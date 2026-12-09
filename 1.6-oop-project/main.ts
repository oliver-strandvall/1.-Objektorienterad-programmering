import Product from "./product.ts";
import Members from "./members.ts";
import WebShop from "./web-shop.ts";
import { createInterface } from 'node:readline/promises';

async function main() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    const members = [
        new Members(1, "Santa Claus"),
        new Members(2, "Admin")
    ];
    const products = [
        new Product(1, "250g Gingerbread", 5, 30), 
        new Product(2, "Christmas tree", 80, 12),
        new Product(3, "500g Christmas ham", 15, 18),
        new Product(4, "LED Christmas lights", 20, 33),
        new Product(5, "300g Christmas special candy", 8, 28)
    ];
    const webShop = new WebShop(products, members);
    let firstTime = true;
    const id = members.length + 1;
    console.log("Welcome to the webshop!");
    console.log("---------------");
    for(let i = 1; i = 1;) {
        if(firstTime) {
            const name = await rl.question("Enter a name: ");
            if(name.trim().length > 2) {
                console.log("---------------");
                webShop.addMember(new Members(id, name));
                firstTime = false;
            } else {
                console.log("Error: Invalid name")
            }
        } else {
            console.log("--- Webshop ---");
            console.log("1. Browse products");
            console.log("2. Show shoppingcart & checkout");
            console.log("---------------");
            console.log("3. Show all members");
            console.log("4. Add new product");
            console.log("5. Add new member");
            console.log("6. Exit");
            const menu = await rl.question("Choose a option: ");
            console.log("---------------");

            if(menu === "1") {
                webShop.showProducts();
                console.log("1. Add product to shoppingcart");
                console.log("2. Exit to menu");
                const storeMenu = await rl.question("Choose a option: ");

                if(storeMenu === "1") {
                    const productId = Number(await rl.question("Enter product id: "));
                    const productQuantity = Number(await rl.question("How many to buy: "));
                    console.log("---------------");
                    webShop.addToCart(id, productId, productQuantity);
                }
            }

            if(menu === "2") {
                const user = webShop.findMember(id);
                user?.shoppingCart.showProducts();
                console.log("1. Checkout");
                console.log("2. Remove product");
                console.log("3. Exit to menu");
                const cartMenu = await rl.question("Choose a option: ");
                console.log("---------------");

                if(cartMenu === "1") {
                    webShop.checkout(id)
                }

                if(cartMenu === "2") {
                    const productId = Number(await rl.question("Enter product id to remove: "));
                    const productQuantity = Number(await rl.question("How many to remove: "));
                    console.log("---------------");
                    webShop.removeFromCart(id, productId, productQuantity);
                }
            }

            if(menu === "3") {
                webShop.showMembers();
            }

            if(menu === "4") {
                const productName = await rl.question("Product name: ");
                const productPrice = Number(await rl.question("Product price: "));
                const productStock = Number(await rl.question("Product stock: "));
                console.log("---------------");
                webShop.addProduct(new Product(products.length + 1, productName, productPrice, productStock));
            }

            if(menu === "5") {
                const memberName = await rl.question("Member name: ");
                console.log("---------------");
                webShop.addMember(new Members(members.length + 1, memberName));
            }

            if(menu === "6") {
                i = 0;
                console.log("You have logged out");
                return rl.close();
            }
        }
    }
}

main();