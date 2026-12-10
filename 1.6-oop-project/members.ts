import Product from "./product.ts";
import Orders from "./orders.ts";
import ShoppingCart from "./shopping-cart.ts";

export default class Members {
    private _id: number;
    private _name: string;
    private _orders: Orders;

    constructor(id: number, name: string) {
        this._id = id;
        this._name = name;
        this._orders = new Orders();
    }

    private _shoppingCart = new ShoppingCart();

    get id(): number {
        return this._id;
    }

    get name(): string {
        return this._name;
    }

    get shoppingCart(): ShoppingCart {
        return this._shoppingCart;
    }

    recordPurchase(product: Product, quantity: number): void {
        this._orders.buy(product, quantity);
    }

    showBoughtProducts(): boolean {
        return this._orders.showOrders();
    }
}