import Product from "./product.ts";
import Members from "./members.ts";

export default class WebShop {
    private _products: Product[] = [];
    private _members: Members[] = [];

    constructor(products: Product[], members: Members[]) {
        this._products = products;
        this._members = members;
    }

    get products(): Product[] {
        return this._products;
    }

    get members(): Members[] {
        return this._members;
    }

    findProduct(id: number): Product | undefined {
        return this._products.find((product) => product.id === id);
    }

    findMember(id: number): Members | undefined {
        return this._members.find((member) => member.id === id);
    }

    addToCart(memberId: number, productId: number, quantity: number): void {
        const member = this.findMember(memberId);
        const product = this.findProduct(productId);

        if (!member || !product) {
            console.log("Error: Failed to find member or product");
            console.log("---------------");
            return;
        }

        if (!member.shoppingCart.addProduct(product, quantity)) {
            console.log("Error: Invalid quantity");
            console.log("---------------");
            return;
        }

        console.log(`Added ${quantity} x ${product.name} to cart`);
        console.log("---------------");
    }

    removeFromCart(memberId: number, productId: number, quantity: number): void {
        const member = this.findMember(memberId);
        const product = this.findProduct(productId);

        if (!member || !product) {
            console.log("Error: Failed to find member or product");
            console.log("---------------");
            return;
        }

        if (!member.shoppingCart.removeProduct(product, quantity)) {
            console.log("Error: Invalid quantity");
            console.log("---------------");
            return;
        }

        console.log(`Removed ${quantity} x ${product.name} from cart`);
        console.log("---------------");
    }

    checkout(memberId: number): void {
        const member = this.findMember(memberId);

        if (!member) {
            console.log("Error: Failed to find member");
            console.log("---------------");
            return;
        }

        const cart = member.shoppingCart;
        const lines = [...cart.items];

        if (lines.length === 0) {
            console.log("Error: Cart is empty");
            console.log("---------------");
            return;
        }

        for (const line of lines) {
            if (line.product.buy(line.quantity)) {
                member.recordPurchase(line.product, line.quantity);
                console.log(`Bought ${line.quantity} x ${line.product.name}`);
                cart.removeProduct(line.product, line.quantity);
            } else {
                console.log(
                    `Error: Not enough stock for ${line.product.name}. Available: ${line.product.available} / ${line.quantity}`
                );
            }
        }
        console.log("---------------");
    }

    addProduct(product: Product) : void {
        this._products.push(product);
        console.log(`Added ${product.name} to products`)
        console.log("---------------")
    }

    addMember(member: Members) : void {
        this._members.push(member);
        console.log(`Added ${member.name} to members`)
        console.log("---------------")
    }

    showProducts() : void {
        console.log("All Products:")
        this.products.forEach(product => {
            console.log(`${product.id}. ${product.name}, ${product.price}€`);
        });
        console.log("---------------")
    }

    showMembers() : void {
        console.log("All Members:")
        this.members.forEach(member => {
            console.log(member.name);
        });
        console.log("---------------")
    }
}