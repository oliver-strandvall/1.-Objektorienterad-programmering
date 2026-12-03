import Product from "./product.ts";
import Members from "./members.ts";
import ShoppingCart from "./shopping-cart.ts";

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

    addToCart(memberId: number, productId: number): void {
        if(!memberId || !productId) {
            console.log("Error: Invalid member or product id");
            console.log("---------------")
            return;
        }
        const member = this.findMember(memberId);
        const product = this.findProduct(productId);
        if(!member || !product) {
            console.log("Error: Failed to find member or product");
            console.log("---------------")
            return;
        }
        member.shoppingCart.addProduct(product);
        console.log(`${product.name} added to cart`);
        console.log("---------------")
    }

    buyProduct(memberId: number, productId: number): void {
        if(!memberId || !productId) {
            console.log("Error: Invalid member or product id");
            console.log("---------------")
            return;
        }
        const member = this.findMember(memberId);
        const product = this.findProduct(productId);
        if(!member || !product) {
            console.log("Error: Failed to find member or product");
            console.log("---------------")
            return;
        }
        if(member.shoppingCart.contains(product)) {
            if(member.buy(product)) {
                member.shoppingCart.removeProduct(product)
            }
        } else {
            console.log(`Error: ${product.name} not in cart`)
            console.log("---------------")
        }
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
            console.log(`${product.id}, ${product.name}, ${product.price}€`);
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