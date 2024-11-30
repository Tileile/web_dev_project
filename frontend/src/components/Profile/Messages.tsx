import { useState, useEffect, useReducer, useCallback, useMemo, useRef } from 'react';
import { Socket } from 'socket.io-client';
import { useSocket } from '../../hooks/useSocket';

// Define Types
interface ChatMessage {
    sender: string;
    receiver: string;
    related_item: string;
    message: string;
    time_created: Date;
}

interface ChatRoom {
    _id: string;
    title: string;
    related_item: string;
    participants: string[];
    messages: ChatMessage[];
}

interface State {
    user: string;
    messages: ChatMessage[];
    chatRooms: ChatRoom[];
    selectedRoom: ChatRoom | null;
    socket: Socket | null;
}

const initialState: State = {
    user: '',
    messages: [],
    chatRooms: [],
    selectedRoom: null,
    socket: null,
};

// Action Types
type Action =
    | { type: 'SET_USER'; payload: string }
    | { type: 'SET_CHAT_ROOMS'; payload: ChatRoom[] }
    | { type: 'SET_MESSAGES'; payload: ChatMessage[] }
    | { type: 'ADD_MESSAGE'; payload: ChatMessage }
    | { type: 'SET_SELECTED_ROOM'; payload: ChatRoom | null }
    | { type: 'SET_SOCKET'; payload: Socket };

// Reducer function
const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case 'SET_USER':
            return { ...state, user: action.payload };
        case 'SET_CHAT_ROOMS':
            return { ...state, chatRooms: action.payload };
        case 'SET_MESSAGES':
            return { ...state, messages: action.payload };
        case 'ADD_MESSAGE':
            return { ...state, messages: [...state.messages, action.payload] };
        case 'SET_SELECTED_ROOM':
            return { ...state, selectedRoom: action.payload, messages: [] };
        case 'SET_SOCKET':
            return { ...state, socket: action.payload };
        default:
            return state;
    }
};

function Messages() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [showChatRooms, setShowChatRooms] = useState(false); // Mobile-specific state
    const socket = useSocket('http://localhost:4000');
    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    // Initialize user and chat rooms
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const storedUser = localStorage.getItem('user');
                const localUser = storedUser ? JSON.parse(storedUser) : null;
                dispatch({ type: 'SET_USER', payload: localUser?.username || '' });

                const res = await fetch('/api/messages/fetchChatrooms', {
                    method: 'POST',
                    credentials: 'include',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username: localUser?.username }),
                });

                const data = await res.json();
                dispatch({ type: 'SET_CHAT_ROOMS', payload: data.chatrooms || [] });
            } catch (error) {
                console.error('Error fetching initial data:', error);
            }
        };

        fetchInitialData();
    }, []);

    // Handle socket connection
    useEffect(() => {
        if (socket) {
            dispatch({ type: 'SET_SOCKET', payload: socket });

            socket.on('receiveMessage', (msg: ChatMessage) => {
                if (state.selectedRoom && msg.related_item === state.selectedRoom.related_item) {
                    dispatch({ type: 'ADD_MESSAGE', payload: msg });
                }
            });
        }

        return () => {
            socket?.off('receiveMessage');
        };
    }, [socket, state.selectedRoom]);

    const fetchRoomMessages = useCallback(async (roomId: string) => {
        try {
            setLoading(true);
            const res = await fetch('/api/messages/fetchChatroomMessages', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chatroomId: roomId }),
            });

            const data = await res.json();
            dispatch({ type: 'SET_MESSAGES', payload: data || [] });
            setLoading(false);
        } catch (error) {
            console.error('Error fetching room messages:', error);
            setLoading(false);
        }
    }, []);

    const joinRoom = useCallback((roomId: string) => {
        const room = state.chatRooms.find((r) => r._id === roomId);
        if (room && socket) {
            socket.emit('joinRoom', roomId);
            fetchRoomMessages(roomId);
            dispatch({ type: 'SET_SELECTED_ROOM', payload: room });
            setShowChatRooms(false); // Close chatrooms list on mobile
        }
    }, [state.chatRooms, socket, fetchRoomMessages]);

    const sendMessage = useCallback(() => {
        if (socket && message.trim() && state.user && state.selectedRoom) {
            const chatMessage = {
                sender: state.user,
                receiver: state.selectedRoom.participants.find((p) => p !== state.user) || '',
                related_item: state.selectedRoom.related_item,
                message: message.trim(),
            };

            socket.emit('chatMessage', chatMessage);
            setMessage('');
        }
    }, [socket, message, state.user, state.selectedRoom]);

    const chatRoomList = useMemo(() => (
        [...state.chatRooms].reverse().map((room) => (
            <li
                key={room._id}
                onClick={() => joinRoom(room._id)}
                className={`cursor-pointer p-3 rounded-lg transition-all duration-200 ease-in-out 
                            ${state.selectedRoom?._id === room._id ? 'bg-blue-100 font-semibold' : 'hover:bg-gray-200'} 
                            flex items-center justify-between`}
            >
                <span className="truncate">{room.participants.filter((p) => p !== state.user)}</span>
                {state.selectedRoom?._id === room._id && (
                    <span className="text-xs text-blue-500">Selected</span>
                )}
            </li>
        ))
    ), [state.chatRooms, joinRoom, state.selectedRoom]);


    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
        }
    }, [state.messages, state.selectedRoom]);

    return (
        <div className="flex flex-col md:flex-row h-screen relative z-10 bg-white mb-24">
            {/* Chatrooms List (Sidebar) */}
            <div
                className={`absolute md:static md:w-1/4 border-r border-gray-300 p-4 bg-gray-100 h-full transform ${showChatRooms ? 'translate-x-0' : '-translate-x-full'
                    } transition-transform duration-300 md:translate-x-0 z-20`}
            >
                <button
                    className="md:hidden bg-blue-500 text-white p-2 rounded mb-4"
                    onClick={() => setShowChatRooms(false)}
                >
                    Close
                </button>
                <h3 className="text-lg font-bold mb-4">Chat Rooms</h3>
                <ul className="space-y-2">
                    {chatRoomList}
                </ul>
            </div>

            {/* Messages Section */}
            <div className="flex-1 flex flex-col p-4 md:p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">
                        {state.selectedRoom?.title || 'Chat Messages'}
                    </h3>
                    <div className="flex flex-col md:flex-row space-y-2 md:space-x-2 md:space-y-0">
                        {/* Close Room Button */}
                        {state.selectedRoom && (
                            <button
                                onClick={() => dispatch({ type: 'SET_SELECTED_ROOM', payload: null })}
                                className="bg-red-500 text-white p-2 rounded hover:bg-red-600 w-full md:w-auto whitespace-nowrap"
                            >
                                Close Room
                            </button>
                        )}
                        {/* Chat Rooms Toggle Button (Mobile) */}
                        <button
                            className="md:hidden bg-blue-500 text-white p-2 rounded w-full md:w-auto whitespace-nowrap"
                            onClick={() => setShowChatRooms(true)}
                        >
                            Chat Rooms
                        </button>
                    </div>
                </div>

                {/* Messages List (Scrollable) */}
                <div className="flex-1 overflow-y-auto bg-gray-50 p-4 rounded max-h-[calc(100vh-180px)] flex-col place-content-end"
                ref={messagesEndRef}>
                    {/* Loading Spinner */}
                    {loading && (
                        <div className="flex justify-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
                        </div>
                    )}

                    {/* Messages List */}
                    {!loading && (
                        <ul className="space-y-2">
                            {state.messages.map((msg, i) => (
                                <li key={i} className="p-2 border-b">
                                    <span><strong>{msg.sender}</strong>: {msg.message}</span>
                                    <span className="block text-xs text-gray-500">{new Date(msg.time_created).toLocaleString()}</span>
                                </li>
                            ))}
                        </ul>   
                    )}
                </div>

                {/* Input Section (Fixed at Bottom) */}
                <div className="mt-4 pt-4 bg-white">
                    <div className="flex flex-col">
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type a message"
                            className="border p-2 w-full rounded"
                        />
                        <button
                            onClick={sendMessage}
                            disabled={!message.trim() || !state.selectedRoom}
                            aria-label='Input message'
                            className="mt-2 bg-blue-500 text-white p-2 rounded hover:bg-blue-600 disabled:opacity-50"
                        >
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Messages;

