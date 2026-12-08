import {cart} from './cart.js';
import { formarPrice, updateCartQuantity } from './utilities.js';

const shoppingSummary = JSON.parse(localStorage.getItem('shopping'));
console.log(shoppingSummary);
updateCartQuantity();

const itemCont = document.querySelector('#shopping-cart');
cart.cartitems.forEach((item) => {
    itemCont.innerHTML += `
        <div class="item">
                    <div class="img">
                        <img src="${item.fullProduct.image}" >
                    </div>
                    <div class="name">
                        <span><strong>${item.fullProduct.name}</strong> </span>
                    </div>
                    <div class="qty">
                        <span>Qty: <strong>${item.itemQuantity}</strong></span>
                    </div>
                    <div class="total-price">
                        <span>Total Price: <strong>${formarPrice(item.fullProduct.price * item.itemQuantity)}</strong> </span>
                    </div>  
                </div>
    `
});

const paymentTotal = document.querySelector('.total-amount');
paymentTotal.innerHTML = `Ksh. ${shoppingSummary.total}`;

const addressCont = document.querySelector('.user-adress');
addressCont.innerHTML = `
    ${shoppingSummary.address.subcounty} | ${shoppingSummary.address.area} | ${shoppingSummary.address.phone}
`;

const optionCont = document.querySelector('.Checkout-delivery-option');
optionCont.innerHTML = `
    You selected the <b>${shoppingSummary.option}</b>. Your Delivery will be between 19th and 21st November.
`;


   