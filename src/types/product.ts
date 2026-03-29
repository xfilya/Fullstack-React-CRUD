export interface Product {
    id: string;
    title: string;
    category: string;
    price: number;
    image_url: string;
    description: string;
    created_at: string;
}

export interface ProductFormValues {
    title: string;
    category: string;
    price: string;
    image_url: string;
    description: string;
}
