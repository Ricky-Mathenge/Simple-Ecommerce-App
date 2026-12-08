import {cart} from './cart.js';
import {products} from './products.js';

export function formarPrice(price) {
    let newPrice = (Math.round(price)/100).toFixed(2);
    return newPrice;
}
export function shortDescription (description) {
    description = description.slice(0, 180);
    return description;
}
export function randomGen () {
        let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789,.'!@#$%^&*()_+-=~`[]{}|;:<>?/";      
        let randomString = "";
        for (let i = 0; i < 20; i++) {
            let randomIndex = Math.floor(Math.random() * characters.length);
            randomString += characters[randomIndex];
        }
       return randomString;
}

export function  updateCartQuantity () {
    let cartQuantity = 0;
       cart.cartitems.forEach((item) =>{
          console.log
          cartQuantity += item.cartquantity;  

        });
       document.querySelector('.cart-count').innerHTML = cartQuantity;
}

export function deliveryFee(deliveryLocation) {
  switch (deliveryLocation) {
    case "nairobi":
      return 0;

    case "nakuru":
      return 200;

    case "kisumu":
      return 350;

    case "mombasa":
      return 450;

    default:
      return 500; // Fallback fee for other locations (or throw an error)
  }
}