import Product from "./product.ts";
import Members from "./members.ts";
import WebShop from "./web-shop.ts";
import { createInterface } from 'node:readline/promises';

async function main() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    const members = [new Members(1, "Santa Claus")];
    const products = [new Product(1, "250g Gingerbread", 5, 15)];
    const webShop = new WebShop(products, members);
    let firstTime = true;
    const id = members.length + 1;
    console.log("Welcome to the webshop!");
    for(let i = 1; i = 1;) {
        if(firstTime) {
            const name = await rl.question("Enter a Name: ");
            if(name.trim().length > 2) {
                webShop.addMember(new Members(id, name));
                firstTime = false;
            } else {
                console.log("Error: Invalid name")
            }
        } else {
            console.log("--- Webshop ---");
            console.log("1. Browse Products");
            console.log("2. Show shoppingcart & checkout");
            console.log("---------------");
            console.log("3. Show all members");
            console.log("4. Add new member");
            console.log("5. Add new product");
            console.log("6. Exit");
            const menu = await rl.question("Choose a option: ");
            console.log("---------------");

            if(menu === "1") {
                webShop.showProducts();
                console.log("1. Add product to shoppingcart");
                // console.log("2. Show shoppingcart & checkout");
                console.log("2. Exit to menu");
                const storeMenu = await rl.question("Choose a option: ");

                if(storeMenu === "1") {
                   const productId = Number(await rl.question("Enter product id: "));
                //    const productQuantity = Number(await rl.question("How many to buy?"));
                   webShop.addToCart(id, productId);
                }

                // if(storeMenu === "2") {
                
                // }
            }

            if(menu === "2") {
                const user = webShop.findMember(id);
                user?.shoppingCart.showProducts();
                console.log("1. Checkout");
                // console.log("2. Return to store")
                console.log("2. Exit to menu");
                const cartMenu = await rl.question("Choose a option: ");

                if(cartMenu === "1") {
                    console.log("This is supposed to buy all items in cart")
                    // webShop.buyProduct(id, )
                }

                // if(cartMenu === "2") {

                // }
            }

            if(menu === "3") {
                webShop.showMembers();
            }

            if(menu === "6") {
                i == 0;
                console.log("You have logged out");
                return rl.close();
            }
        }
    }
}

main();