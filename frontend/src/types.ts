export interface Item {
    id: number;
    name: string;
    location: string;
    description: string;
    price?: number;
    image: string;
    date: Date;
}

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
