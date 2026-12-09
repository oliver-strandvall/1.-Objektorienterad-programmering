import type Product from "./product.ts";

type OrderLine = {
    product: Product;
    quantity: number;
};

export default class Orders {
    private _orders: OrderLine[] = [];

    buy(product: Product, quantity: number): void {
        this._orders.push({ product, quantity });
    }

    showOrders(): void {
        for (const order of this._orders) {
            console.log(`${order.quantity} x ${order.product.name}`);
        }
    }
}