export interface Item {
    _id: number;
    seller_id: string;
    seller_name: string;
    title: string;
    description: string;
    price?: number;
    region: string;
    city: string;
    mainCategory: string;
    subCategory1: string;
    subCategory2: string;
    images: string[];
    tags: string[];
    createdAt: string;
    updatedAt: string;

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

export interface Category {
    _id: string;
    name: string;
    subcategories: Category[];
}

export interface Location {
    name: string;
    cities: string[];
}