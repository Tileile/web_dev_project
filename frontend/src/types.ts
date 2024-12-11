import { Socket } from "socket.io-client";

// types for the items fetched from the api
export interface Item {
    _id: number;
    seller_id: string;
    seller_name: string;
    title: string;
    description: string;
    price?: number;
    region: string;
    city: string;
    condition: string;
    mainCategory: string;
    subCategory1: string;
    subCategory2: string;
    images: string[];
    tags: string[];
    createdAt: string;
    updatedAt: string;
}

// types for the user fetched from the api
export interface User {
    _id: string;
    username: string;
    email: string;
    phone: string;
    city: string;
    region: string;
    fullName: string;
}

export interface ApiError {
    error: string;
}

export interface Category {
    _id: string;
    name: string;
    subcategories: Category[];
}

export interface Location {
    name: string;
    cities: string[];
}

// Message types used in messages.tsx
export interface ChatMessage {
    sender: string;
    receiver: string;
    related_item: string;
    message: string;
    time_created: Date;
}

export interface ChatRoom {
    _id: string;
    title: string;
    related_item: string;
    participants: string[];
    messages: ChatMessage[];
}

export interface State {
    user: string;
    messages: ChatMessage[];
    chatRooms: ChatRoom[];
    selectedRoom: ChatRoom | null;
    socket: Socket | null;
}