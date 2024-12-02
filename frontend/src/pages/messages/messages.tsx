import React, { useState, useEffect } from 'react';
import io, { Socket } from 'socket.io-client';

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
    participants: any[];
    messages: ChatMessage[];
}

const Chat: React.FC = () => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [message, setMessage] = useState<string>('');
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [user, setUsername] = useState<string>('');
    const [receiver, setReceiver] = useState<any>(null);
    const [relatedItem, setRelatedItem] = useState<string>('');
    const [chatRooms, setChatRooms] = useState<ChatRoom[]>([]);
    const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
    const [selectedRoomTitle, setSelectedRoomTitle] = useState<string>('');

    useEffect(() => {
        const newSocket: Socket = io('http://localhost:4000');
        setSocket(newSocket);

        // Fetch the logged in user's username
        const fetchUser = async () => {
            try {
                const response = await fetch('/user/whoami', {
                    method: 'GET',
                    credentials: 'include',
                });
                const data = await response.json();
                setUsername(data.username);

                // Fetch chat rooms after fetching the username
                fetchChatRooms(data.username);
            } catch (error) {
                console.error('Error fetching user', error);
            }
        };

        fetchUser();

        // Fetch chat rooms from the server
        const fetchChatRooms = async (username: string) => {
            try {
                const response = await fetch('/user/fetchMessages', {
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ username }),
                });
                const data = await response.json();
                if (!response.ok) {
                    console.error('Error fetching chat rooms', data.error);
                    return;
                } else {
                    console.log('Chat rooms:', data.chatrooms);
                    setChatRooms(data.chatrooms);
                }  
            } catch (error) {
                console.error('Error fetching chat rooms', error);
            }
        };

        newSocket.on('receiveMessage', (msg: ChatMessage) => {
            setMessages((prev) => [...prev, msg]);
        });

        return () => {
            newSocket.disconnect();
        };
    }, []);

    const joinRoom = (roomId: string) => {
        if (socket) {
            const room = chatRooms.find((room) => room._id === roomId);
            if (room) {
                socket.emit('joinRoom', roomId);
                setSelectedRoom(roomId);
                setSelectedRoomTitle(room.title)
                setMessages([]); // Clear messages when switching rooms
                setReceiver(room.participants.find((participant) => participant !== user));
                setRelatedItem(room.related_item);
            }   
        }
    };

    const sendMessage = () => {
        if (socket && message.trim() && user && selectedRoom) {
            const chatMessage: ChatMessage = { sender: user, receiver: receiver, related_item: relatedItem, message: message };
            socket.emit('chatMessage', chatMessage);
            setMessage(''); // Clear the input
        }
    };

    return (
        <div className="flex">
            <div className="w-1/4 border-r border-gray-300 p-4">
                <h3>Chat Rooms</h3>
                <ul>
                    {chatRooms && chatRooms.map((room) => (
                        <li key={room._id} onClick={() => joinRoom(room._id)} style={{ cursor: 'pointer', padding: '5px 0' }}>
                            {room.title}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="flex-1 p-4">
                <div>
                    <h3 className="text-lg font-semibold mb-4">{selectedRoomTitle || 'Chat Messages'}</h3>
                    <ul className="space-y-2">
                        {messages.map((msg, index) => (
                            <li key={index}>{msg.sender}: {msg.message}</li>
                        ))}
                    </ul>
                </div>
                <div className="mt-4">
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type a message"
                    />
                    <button onClick={sendMessage} className="mt-2 bg-blue-500 text-white p-2 rounded hover:bg-blue-600">Send</button>
                </div>
            </div>
        </div>
    );
};

export default Chat;