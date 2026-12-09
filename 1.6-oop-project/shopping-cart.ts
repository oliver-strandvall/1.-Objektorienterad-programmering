import Product from "./product.ts";

export type CartLine = {
    product: Product;
    quantity: number;
};

export default class ShoppingCart {
    private _items: CartLine[] = [];
    private _totalPrice = 0;

    get items(): readonly CartLine[] {
        return this._items;
    }

    get totalPrice(): number {
        return this._totalPrice;
    }

    addProduct(product: Product, quantity: number): boolean {
        if (!Number.isInteger(quantity) || quantity <= 0) {
            return false;
        }

        const existingLine = this._items.find(
            line => line.product.id === product.id
        );

        if (existingLine) {
            existingLine.quantity += quantity;
        } else {
            this._items.push({ product, quantity });
        }

        this.calculateTotal();
        return true;
    }

    removeProduct(product: Product, quantity: number): boolean {
        if (!Number.isInteger(quantity) || quantity <= 0) {
            return false;
        }

        const index = this._items.findIndex(
            line => line.product.id === product.id
        );

        if (index === -1) {
            return false;
        }

        const line = this._items[index];
        if (!line) {
            return false;
        }

        if (quantity >= line.quantity) {
            this._items.splice(index, 1);
        } else {
            line.quantity -= quantity;
        }

        this.calculateTotal();
        return true;
    }

    showProducts(): void {
        console.log("Shopping Cart:");

        for (const line of this._items) {
            console.log(
                `${line.product.id}. ${line.quantity} x ${line.product.name} — €${line.product.price * line.quantity}`
            );
        }

        console.log(`Total: €${this._totalPrice}`);
        console.log("---------------");
    }

    private calculateTotal(): void {
        this._totalPrice = this._items.reduce(
            (total, line) => total + line.product.price * line.quantity,
            0
        );
    }
}