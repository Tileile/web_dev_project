import { useState, useEffect, useReducer, useRef } from 'react';
import { Socket } from 'socket.io-client';
import { useAuthContext } from '../../hooks/useAuthContext';
import { useNotification } from '../../hooks/useNotification';
import { ChatMessage, ChatRoom, State } from '../../types';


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
    | { type: 'UPDATE_SELECTED_ROOM'; payload: { roomId: string; newTitle: string; related_item: string } }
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
        case 'SET_SOCKET':
            return { ...state, socket: action.payload };
        case 'SET_SELECTED_ROOM':
            if (!action.payload) {
                state.socket?.emit('leaveRoom', state.selectedRoom?._id);
                return { ...state, selectedRoom: null, messages: [] };
            }
            return { ...state, selectedRoom: action.payload, messages: [] };
        case 'UPDATE_SELECTED_ROOM':
            return {
                ...state,
                chatRooms: state.chatRooms.map(room =>
                    room._id === action.payload.roomId
                        ? { ...room, title: action.payload.newTitle, related_item: action.payload.related_item }
                        : room
                ),
                selectedRoom: state.selectedRoom?._id === action.payload.roomId
                    ? { ...state.selectedRoom, title: action.payload.newTitle, related_item: action.payload.related_item }
                    : state.selectedRoom
            };
        default:
            return state;
    }
};

function Messages() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [showChatRooms, setShowChatRooms] = useState(false); // Mobile-specific state
    const { socket, roomchange } = useNotification();
    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    const { data } = useAuthContext();
    const localUser = data.user;

    // Initialize user and chat rooms
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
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
    }, [roomchange]);

    // Handle socket connection
    useEffect(() => {
        if (socket) {
            dispatch({ type: 'SET_SOCKET', payload: socket });

            socket.on('receiveMessage', (msg: ChatMessage) => {
                if (state.selectedRoom && msg.related_item === state.selectedRoom.related_item) {
                    dispatch({ type: 'ADD_MESSAGE', payload: msg });
                }
            });

            socket.on('receiveUpdateMessage', (msg: ChatMessage) => {
                if (state.selectedRoom) {
                    dispatch({ type: 'ADD_MESSAGE', payload: msg });
                }
            });

            socket.on('updateChatroomTitle', (newTitle: string, related_item: string) => {
                dispatch({
                    type: 'UPDATE_SELECTED_ROOM',
                    payload: {
                        roomId: state.selectedRoom?._id || '',
                        newTitle,
                        related_item,
                    }
                });

            });
        }

        return () => {
            socket?.off('receiveMessage');
            socket?.off('receiveUpdateMessage');
            socket?.off('updateChatroomTitle');
        };
    }, [socket, state.selectedRoom]);

    // Fetch messages for selected room
    const fetchRoomMessages = async (roomId: string) => {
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
    };

    // Join a chat room
    const joinRoom = (roomId: string) => {
        const room = state.chatRooms.find((r) => r._id === roomId);
        if (room && socket) {
            socket.emit('joinRoom', { roomId, username: localUser?.username });
            fetchRoomMessages(roomId);
            dispatch({ type: 'SET_SELECTED_ROOM', payload: room });
            setShowChatRooms(false); // Close chatrooms list on mobile
        }
    };

    // Send a message
    const sendMessage = () => {
        if (socket && message.trim() && state.user && state.selectedRoom) {
            const chatMessage = {
                sender: state.user,
                receiver: state.selectedRoom.participants.find((p) => p !== state.user) || '',
                related_item: state.selectedRoom.related_item,
                message: message.trim(),
                time_created: new Date(),
                roomId: state.selectedRoom._id,
            };

            socket.emit('chatMessage', chatMessage);
            setMessage('');
        }
    };

    // Chat Rooms List (sidebar)
    const chatRoomList = [...state.chatRooms].reverse().map((room) => (
        <li
            key={room._id}
            onClick={() => joinRoom(room._id)}
            className={`cursor-pointer p-3 rounded-lg transition-all duration-200 ease-in-out 
                        ${state.selectedRoom?._id === room._id ? 'bg-blue-100 dark:bg-blue-400 font-semibold' : 'hover:bg-gray-200 dark:hover:bg-blue-700'} 
                        flex items-center justify-between`}
            aria-label={`Chat room with ${room.participants.filter((p) => p !== state.user).join(', ')}`}
        >
            <span className="truncate">{room.participants.filter((p) => p !== state.user)}</span>
            {state.selectedRoom?._id === room._id && (
                <span className="text-xs text-blue-500 dark:text-blue-400">Selected</span>
            )}
        </li>
    ));

    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
        }
    }, [state.messages, state.selectedRoom]);

    return (
        <div className="flex flex-col md:flex-row h-screen max-h-[800px] relative z-10 bg-white dark:bg-avg-green mb-24">
            {/* Chatrooms List (Sidebar) */}
            <div
                className={`absolute md:static md:w-1/4 w-1/2 max-w-[300px] h-full border-gray-300 p-4 bg-gray-100 dark:bg-gray-500 transform ${showChatRooms ? 'left-0' : '-left-full md:left-0'
                    } transition-all duration-300 z-20`}
                aria-label="Chatrooms List"
            >
                <button
                    className="md:hidden bg-blue-500 text-white p-2 rounded mb-4"
                    onClick={() => setShowChatRooms(false)}
                    aria-label="Close Chatrooms List"
                >
                    Close
                </button>
                <h3 className="text-lg dark:text-white font-bold mb-4">Chat Rooms</h3>
                <ul className="space-y-2 dark:text-white">
                    
                    {/* Chat Rooms List */}
                    {chatRoomList}
                </ul>
            </div>

            {/* Messages Section */}
            <div className="flex-1 flex flex-col p-4 md:p-6" aria-label="Messages Section">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold dark:text-white">
                        {state.selectedRoom?.title || 'Chat Messages'}
                    </h3>
                    <div className="flex flex-col md:flex-row space-y-2 md:space-x-2 md:space-y-0">
                        {/* Close Room Button */}
                        {state.selectedRoom && (
                            <button
                                onClick={() => dispatch({ type: 'SET_SELECTED_ROOM', payload: null })}
                                className="bg-red-500 text-white p-2 rounded hover:bg-red-600 w-full md:w-auto whitespace-nowrap"
                                aria-label="Close Room"
                            >
                                Close Room
                            </button>
                        )}
                        {/* Chat Rooms Toggle Button (Mobile) */}
                        <button
                            className="md:hidden bg-blue-500 text-white p-2 rounded w-full md:w-auto whitespace-nowrap"
                            onClick={() => setShowChatRooms(true)}
                            aria-label="Open Chatrooms List"
                        >
                            Chat Rooms
                        </button>
                    </div>
                </div>

                {/* Messages List (Scrollable) */}
                <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-500 dark:text-gray-100 p-4 rounded max-h-[calc(100vh-180px)] flex-col place-content-end"
                    ref={messagesEndRef} aria-label="Messages List">
                    {/* Loading Spinner */}
                    {loading && (
                        <div className="flex justify-center" aria-label="Loading">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 dark:border-white"></div>
                        </div>
                    )}

                    {/* Messages List */}
                    {!loading && (
                        <ul className="space-y-2">
                            {state.messages.map((msg, i) => (
                                <li key={i} className="py-1 px-2" aria-label={`Message from ${msg.sender}`}>
                                    <span><strong>{msg.sender}</strong>: {msg.message}</span>
                                    <span className="block text-xs text-gray-500 dark:text-gray-300">{new Date(msg.time_created).toLocaleString()}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Input Section (Fixed at Bottom) */}
                <div className="mt-4 pt-4" aria-label="Message Input Section">
                    <form action="submit">
                        <div className="flex flex-col">
                            <input
                                type="text"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Type a message"
                                className="p-2 w-full rounded border dark:border-none dark:text-white dark:bg-gray-500"
                                aria-label="Type a message"
                            />
                            <button
                                onClick={sendMessage}
                                disabled={!message.trim() || !state.selectedRoom}
                                aria-label='Send message'
                                className="mt-2 bg-blue-500 text-white p-2 rounded hover:bg-blue-600 disabled:opacity-50"
                            >
                                Send
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div >
    );
}

export default Messages;
