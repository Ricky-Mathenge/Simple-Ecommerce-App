import {products} from "./products.js";
import {cart} from "./cart.js";

import { formarPrice, updateCartQuantity } from "./utilities.js";
// ------ Grabbing the html containers


updateCartQuantity();
const footwearContainer = document.querySelector('.js-footwear');

products.forEach((product) => {
    if(product.category === 'Safety Footwear'){
       footwearContainer.innerHTML += `<div class="product" data-product-id="${product.id}">
                <img src="${product.image}" alt="Ace Wolverine Safety Shoes">
                <h3>${product.name}</h3>
                <p>$ ${formarPrice(product.price)}</p>
                <button id="add-to-cart-btn" data-product-id="${product.id}" >Add to Cart</button>
            </div>`;  
    }
    
});

const helmetsContainer = document.querySelector('.js-helmets');
products.forEach((product) => {
    if(product.category === 'Safety Helmets'){
       helmetsContainer.innerHTML += `<div class="product" data-product-id="${product.id}">
                <img src="${product.image}" alt="Ace Wolverine Safety Shoes">
                <h3>${product.name}</h3>
                <p>$ ${formarPrice(product.price)}</p>
                <button id="add-to-cart-btn" data-product-id="${product.id}" >Add to Cart</button>
            </div>`;  
    }
    
});


const cartButton = document.querySelectorAll('#add-to-cart-btn');

cartButton.forEach((button) => {
    button.addEventListener('click', () => { 

        const prodId = button.dataset.productId;
        cart.addToCart(prodId); 
        updateCartQuantity();
        
        button.innerHTML = "Added";
        button.style.background = "rgb(197, 197, 197)";
        button.style.color = "rgb(29, 29, 29)";
    });
           
});

    






