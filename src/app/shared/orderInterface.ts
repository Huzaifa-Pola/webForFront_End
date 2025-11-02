export interface Order {
    _id: string;
    customer: any;
    orderDetails: OrderDetail[];
    orderNumber: string;
    status: string;
}

export interface OrderDetail {
    _id: string;
    qty: number;

    product: {
        name: string;
        price: number;
        description: string;
        image:string;
    };
   
}


export interface ProductSummary {
    productId: string;
    name: string;
    qty: number;
    price: number;
    description: string;
}