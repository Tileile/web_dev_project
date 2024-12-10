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