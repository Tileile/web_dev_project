## Self-Assessment

### Code Functionality
The provided code defines a `NotificationContext` using React's Context API to manage notification-related state and socket connections within a React application. The context includes the unread notification count, a socket instance, and a boolean indicating room changes.

### Key Features
1. **Context Creation**: The `NotificationContext` is created with TypeScript, ensuring type safety for the context values.
2. **State Management**: The component manages three pieces of state: `unreadCount`, `roomchange`, and `socket`.
3. **Socket Integration**: The code integrates with `socket.io` to handle real-time notifications and room changes.
4. **Data Fetching**: It fetches the unread notification count from an API endpoint when the component mounts.
5. **Effect Hooks**: Two `useEffect` hooks are used to fetch data and set up the socket connection, ensuring side effects are managed appropriately.

### Strengths
- **Type Safety**: Using TypeScript ensures that the context values and state are type-checked, reducing potential runtime errors.
- **Separation of Concerns**: The code separates the context logic from the rest of the application, making it modular and easier to maintain.
- **Real-Time Updates**: The integration with `socket.io` allows the application to receive real-time updates, enhancing the user experience.

### Areas for Improvement
- **Error Handling**: While there is basic error handling for the fetch request, additional error handling could be added for the socket events.
- **Code Comments**: Adding comments to explain the purpose of each state variable and effect hook would improve code readability.
- **Dependency Management**: The `useEffect` hooks depend on `data.user`, but it might be beneficial to add more specific dependencies if the user object has nested properties that could change.

### Conclusion
Overall, the code is well-structured and demonstrates a good understanding of React, TypeScript, and `socket.io`. By addressing the areas for improvement, the code can become even more robust and maintainable.

```typescript
// MessageNotificationProvider.tsx

import React, { createContext, useState, ReactNode, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthContext } from '../hooks/useAuthContext';

interface NotificationContextType {
  unreadCount: number;
  setUnreadCount: React.Dispatch<React.SetStateAction<number>>;
  socket: Socket | null;
  roomchange: boolean;
}

export const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [roomchange, setRoomchange] = useState<boolean>(false);
  const [socket, setSocket] = useState<Socket | null>(null);
  const { data } = useAuthContext();

  useEffect(() => {
    const fetchUnreadCount = async () => {
      if (!data.user) return;
      try {
        const res = await fetch('/api/messages/fetchUnreadCount', {
          method: 'POST',
          credentials: 'include',
        });

        const data = await res.json();
        setUnreadCount(data.unreadCount || 0);
      } catch (error) {
        console.error('Error fetching unread count:', error);
      }
    };

    fetchUnreadCount();
  }, [data.user]);

  useEffect(() => {
    if (!data.user?.username) return;
    const newSocket = io('/');
    setSocket(newSocket);

    // Register the user with the socket to a user room
    newSocket.emit('register', data.user.username);

    // Listen for notifications
    newSocket.on('updateNotifications', (data) => {
      setUnreadCount(data.unreadCount);
    });
    newSocket.on('roomChange', () => {
      if (roomchange) {
        setRoomchange(false);
      } else {
        setRoomchange(true);
      }
    });

    return () => {
      newSocket.off('updateNotifications');
      newSocket.close();
    };
  }, [data.user]);

  return (
    <NotificationContext.Provider value={{ unreadCount, setUnreadCount, socket, roomchange }}>
      {children}
    </NotificationContext.Provider>
  );
};
```



## Self-Assessment

### Code Functionality
The provided code defines a chat application using React's `useReducer` hook for state management and `socket.io` for real-time communication. The application manages user data, chat rooms, messages, and socket connections.

### Key Features
1. **State Management**: The `useReducer` hook is used to manage complex state transitions, making the state logic more predictable and easier to debug.
2. **Socket Integration**: The code integrates with `socket.io` to handle real-time messaging and updates to chat room titles.
3. **Data Fetching**: It fetches initial user and chat room data from an API endpoint when the component mounts.
4. **Effect Hooks**: Multiple `useEffect` hooks are used to handle side effects such as fetching data and setting up socket connections.
5. **Mobile-Specific State**: The code includes state management for mobile-specific UI behavior, such as showing and hiding chat rooms.

### Strengths
- **Predictable State Management**: Using `useReducer` provides a clear and predictable way to manage state transitions, especially for complex state logic.
- **Real-Time Updates**: The integration with `socket.io` allows the application to receive real-time updates, enhancing the user experience.
- **Modular Code**: The code is modular, with separate functions for fetching data, joining rooms, and sending messages, making it easier to maintain and extend.

### Areas for Improvement
- **Error Handling**: While there is basic error handling for fetch requests, additional error handling could be added for socket events and state transitions.
- **Code Comments**: Adding comments to explain the purpose of each state variable, action type, and effect hook would improve code readability.
- **Dependency Management**: The `useEffect` hooks depend on `socket` and `state.selectedRoom`, but it might be beneficial to add more specific dependencies if the state object has nested properties that could change.

### Conclusion
Overall, the code is well-structured and demonstrates a good understanding of React, `useReducer`, and `socket.io`. By addressing the areas for improvement, the code can become even more robust and maintainable.

```typescript
// Messages.tsx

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

    const joinRoom = (roomId: string) => {
        const room = state.chatRooms.find((r) => r._id === roomId);
        if (room && socket) {
            socket.emit('joinRoom', { roomId, username: localUser?.username });
            fetchRoomMessages(roomId);
            dispatch({ type: 'SET_SELECTED_ROOM', payload: room });
            setShowChatRooms(false); // Close chatrooms list on mobile
        }
    };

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

```
## self assesment: useSignup hook

### modularization

1. **Moved signup logic to useSignup hook instead of having it in the signup page**

```typescript
// useSignup.tsx
const useSignup = () => {
    const navigate = useNavigate();
    const [state, dispatchEvent] = useReducer(reducer, initialState);
    const [locations, setLocations] = useState<Region[]>([]);
    const [isPasswordFocused, setPasswordFocused] = useState(false);
```