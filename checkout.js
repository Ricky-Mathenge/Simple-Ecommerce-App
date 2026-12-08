import  {cart } from "./cart.js";
import {products} from "./products.js";
import { formarPrice, shortDescription, updateCartQuantity } from "./utilities.js";
import {orderSumFunction} from './orderSummary.js';



updateCartQuantity();
const cartSummary = document.querySelector('.cart-items');

if(cart.cartitems.length === 0){
    cartSummary.innerHTML = "No Items in cart.";
    console.log('no cart items');
}

    
cart.cartitems.forEach((item) => {
    cartSummary.innerHTML += 
        `<div class="cart-item js-container-${item.fullProduct.id}">
            <img src="${item.fullProduct.image}" alt="Ace Wolverine Safety Shoes">
            <div class="item-details">
                <div class="item-meta">
                    <h3>${item.fullProduct.name}</h3>
                    <p class="description">${shortDescription(item.fullProduct.description)}...</p> 
                </div>
                <div class="item-info">
                    <p class="price">Price: $${formarPrice(item.fullProduct.price)}  <span class="qtymultiplier js-multiplier-counter" data-times-counter="${item.fullProduct.id}" > &nbsp; x ${item.itemQuantity}</span></p>
                    <label>Quantity: <input type="number" class="js-quantity-count" data-item-quantity="${item.fullProduct.id}" value="1" min="1"></label>
                    <button class="remove-btn js-cart-remove" data-remove-id="${item.fullProduct.id}">Remove</button>
                </div>                           
            </div>
        </div>`;

}); 



export function quantityCounter () {

    const qtyinputs = document.querySelectorAll('.js-quantity-count');
    qtyinputs.forEach((input) => {
        
        let matchingItem;      
        input.addEventListener('change', ()=> {
            
            const productId = input.dataset.itemQuantity;
            const newQuantity = Number(input.value);           
            let matchingCounter;
            matchingItem = cart.cartitems.find((item) => item.fullProduct.id === productId);
            matchingItem.itemQuantity = newQuantity;
            
            const timesCont = document.querySelectorAll('.js-multiplier-counter');  
            timesCont.forEach((cont) => {
                const spanId = cont.dataset.timesCounter;
                matchingCounter = cart.cartitems.find((item) => item.fullProduct.id === spanId);
                cont.innerHTML = 'x ' + matchingCounter.itemQuantity; 
                      
            }) 

            cart.saveToStorage();
            orderSumFunction();  
            });   
    });
}
quantityCounter();


const removeBtn = document.querySelectorAll('.js-cart-remove');

removeBtn.forEach((button) => {
    button.addEventListener('click', () => {
       
        let buttonId = button.dataset.removeId;
        let matchingItem;
        const container = document.querySelector(`.js-container-${CSS.escape(buttonId)}`);
        container.remove();

        matchingItem = cart.cartitems.filter(item => item.fullProduct.id !== buttonId);
        cart.cartitems.splice(matchingItem, 1);
        

        cart.saveToStorage();
        orderSumFunction();

    });

});




