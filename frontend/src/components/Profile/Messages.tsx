import { useState, useEffect, useReducer } from 'react';
import io, { Socket } from 'socket.io-client';

// Define Types
interface ChatMessage {
    sender: string;
    receiver: string;
    related_item: string;
    message: string;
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

    // Initialize socket connection
    useEffect(() => {
        const socket = io('http://localhost:4000');
        dispatch({ type: 'SET_SOCKET', payload: socket });

        socket.on('connect', () => {
            console.log('Socket connected:', socket.id);
        });

        // Clean up socket connection on unmount
        return () => {
            socket.disconnect();
        };
    }, []);

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const storedUser = localStorage.getItem('user');
                const localUser = storedUser ? JSON.parse(storedUser) : null;
                dispatch({ type: 'SET_USER', payload: localUser?.username || '' });

                const roomRes = await fetch('api/messages/fetchChatrooms', {
                    method: 'POST',
                    credentials: 'include',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username: localUser?.username }),
                });

                const roomData = await roomRes.json();
                dispatch({ type: 'SET_CHAT_ROOMS', payload: roomData.chatrooms || [] });
            } catch (error) {
                console.error('Error fetching initial data:', error);
            }
        };

        fetchInitialData();
    }, []);

    // Handle new incoming messages
    useEffect(() => {
        if (state.socket) {
            const handleReceiveMessage = (msg: ChatMessage) => {
                // Only add the message if it belongs to the selected room
                if (state.selectedRoom && msg.related_item === state.selectedRoom.related_item) {
                    dispatch({ type: 'ADD_MESSAGE', payload: msg });
                }
            };
    
            state.socket.on('receiveMessage', handleReceiveMessage);
    
            return () => {
                state.socket?.off('receiveMessage', handleReceiveMessage);
            };
        }
    }, [state.socket, state.selectedRoom]);
    

    // Fetch messages of a specific chatroom
    const fetchRoomMessages = async (id: string) => {
        try {
            setLoading(true);
            const response = await fetch('/api/messages/fetchChatroomMessages', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chatroomId: id }),
            });

            const data = await response.json();
            console.log(data)
            dispatch({ type: 'SET_MESSAGES', payload: data || [] });
            setLoading(false);
        } catch (error) {
            console.error('Error fetching room messages:', error);
        }
    };

    const joinRoom = (roomId: string) => {
        if (!state.chatRooms.length) {
            console.error('Chat rooms have not loaded yet.');
            return;
        }
    
        const room = state.chatRooms.find((r) => r._id === roomId);
        if (!room) {
            console.error('Invalid Room ID:', roomId);
            return;
        }
    
        if (state.socket) {
            console.log
            state.socket.emit('joinRoom', roomId);
            fetchRoomMessages(roomId);
            dispatch({ type: 'SET_SELECTED_ROOM', payload: room });
        } else {
            console.error('Socket is not initialized.');
        }
    };
    
    // Send a message to the selected chatroom
    const sendMessage = () => {
        if (state.socket && message.trim() && state.user && state.selectedRoom) {
            const chatMessage: ChatMessage = {
                sender: state.user,
                receiver: state.selectedRoom.participants.filter((p) => p !== state.user)[0],
                related_item: state.selectedRoom.related_item,
                message: message.trim(),
            };
            state.socket.emit('chatMessage', chatMessage);
            setMessage('');
        }
    };

    return (
        <div className="flex">
            <div className="w-1/4 border-r border-gray-300 p-4">
                <h3>Chat Rooms</h3>
                <ul>
                    {state.chatRooms && state.chatRooms.map((room) => (
                        <li
                            key={room._id}
                            onClick={() => joinRoom(room._id)}
                            style={{ cursor: 'pointer', padding: '5px 0' }}
                        >
                            {room.title}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex-1 p-4">
                <div>
                    <h3 className="text-lg font-semibold mb-4">
                        {state.selectedRoom?.title || 'Chat Messages'}
                    </h3>
                    <ul className="space-y-2">
                        {!loading && state.messages.map((msg, i) => (
                            <li key={i}>
                                <strong>{msg.sender}</strong>: {msg.message}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-4">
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
                        className="mt-2 bg-blue-500 text-white p-2 rounded hover:bg-blue-600 disabled:opacity-50"
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Messages;
