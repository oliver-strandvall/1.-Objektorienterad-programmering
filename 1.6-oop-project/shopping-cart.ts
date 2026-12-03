import Product from "./product.ts";

export default class ShoppingCart {
    private _shoppingCart: Product[] = [];
    private _totalPrice: number;

    constructor(shoppingCart: Product[] = [], totalPrice: number = 0) {
        this._shoppingCart = shoppingCart;
        this._totalPrice = totalPrice;
    }

    get shoppingCart(): Product[] {
        return this._shoppingCart;
    }

    get totalPrice(): number {
        return this._totalPrice;
    }

    addProduct(product: Product) {
        this.shoppingCart.push(product);
        this.calculateTotal();
    }

    removeProduct(product: Product): boolean {
        const index = this._shoppingCart.indexOf(product);
        if (index === -1) return false;

        this._shoppingCart.splice(index, 1);
        this.calculateTotal();
        return true;
    }

    showProducts() {
        console.log("Shopping Cart:")
        this.shoppingCart.forEach(item => {
            console.log(item.name);
        });
        console.log("---------------")
    }

    contains(product: Product): boolean {
        this.shoppingCart.forEach(item => {
            if(item.id === product.id) {
                return true;
            }
        });
        return false;
    }

    calculateTotal(): number {
        this._totalPrice = this._shoppingCart.reduce(
            (total, product) => total + product.price,
            0
        );
        return this._totalPrice;
    }
}