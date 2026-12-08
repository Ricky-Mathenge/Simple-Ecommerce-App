import {cart} from './cart.js';
import { formarPrice, deliveryFee } from './utilities.js';
import {quantityCounter} from './checkout.js';


// 1. Initialize as a plain object (removed the square brackets [ ])
const defaultSummary = {
  total: 0,
  location: '',
  option: '',
  charges: null,
  address: {
    phone: '',
    email: '',
    subcounty: '',
    area: ''
  }
};

const savedShopping = JSON.parse(localStorage.getItem('shopping')) || {};

// Safely merge so 'address' always exists even if old localStorage data is present
export let shoppingSummary = {
  ...defaultSummary,
  ...savedShopping,
  address: {
    ...defaultSummary.address,
    ...(savedShopping.address || {})
  }
};

function saveShopping() {
  localStorage.setItem('shopping', JSON.stringify(shoppingSummary));
}

export function orderSumFunction() {
  let allTotals = 0;
  const totals = document.querySelector('#total-amount');
  const totalDue = document.querySelector('#total-due-amount');

  cart.cartitems.forEach((item) => {
    allTotals += item.fullProduct.price * item.itemQuantity;
  });

  const taxedTotal = allTotals * 0.1;
  const grandTotal = formarPrice(allTotals + taxedTotal);

  totals.innerHTML = 'Ksh ' + formarPrice(allTotals);
  totalDue.innerHTML = 'Ksh ' + grandTotal;

  // Update object and save to localStorage
  shoppingSummary.total = grandTotal;
  saveShopping();
}

export function getDeliveryOption() {
  document.querySelectorAll('input[name="delivery"]').forEach((radio) => {
    radio.addEventListener('change', (item) => {
      shoppingSummary.option = item.target.value;
      saveShopping();
      console.log('Option saved:', shoppingSummary.option);
    });
  });
}

export function getdeliveryFee() {
  const locationOptions = document.querySelector('#location');
  const deliveryFeeCont = document.querySelector('#delivery-fee');

  // Initialize with current dropdown value if one is already selected
  if (locationOptions.value) {
    shoppingSummary.location = locationOptions.value;
    shoppingSummary.charges = deliveryFee(locationOptions.value);
    deliveryFeeCont.innerHTML = 'Delivery Fee: Ksh ' + shoppingSummary.charges;
    saveShopping();
  }

  locationOptions.addEventListener('change', (location) => {
    const selectedLocation = location.target.value;
    const charge = deliveryFee(selectedLocation); // Fixed capital 'F'

    shoppingSummary.location = selectedLocation;
    shoppingSummary.charges = charge;
    saveShopping();

    deliveryFeeCont.innerHTML = 'Delivery Fee: Ksh ' + charge;
    console.log(selectedLocation, charge);
  });
}

function getAddressDetails() {
    if(!shoppingSummary.address) {

    }
    document.querySelectorAll('[data-address-field]')
    .forEach((field) => {
        field.addEventListener('change', () => {
            const key = field.dataset.addressField;
            shoppingSummary.address[key] = field.value;
            saveShopping();
        });
    });
 
    
}
getAddressDetails();

function goToOrder() {
  document.addEventListener('DOMContentLoaded', () => {
    const checkoutBtn = document.querySelector('#checkout-btn');checkoutBtn.addEventListener('click', () => {
        // Check shoppingSummary properties directly; allow charges to be 0
        const isValid =
        shoppingSummary.total > 0 &&
        shoppingSummary.location !== '' &&
        shoppingSummary.option !== '' &&
        shoppingSummary.charges !== null &&
        shoppingSummary.charges !== undefined &&
        shoppingSummary.address.phone !== '' &&
        shoppingSummary.address.email !== '' &&
        shoppingSummary.address.subcounty !== '' &&
        shoppingSummary.address.area !== '';

        if (isValid) {
        console.log('All good, proceeding:', shoppingSummary);
        window.location.href = "checkout.html";
        } else {
        console.log('Missing required fields:', shoppingSummary);
        alert('Please select a delivery location and delivery option before proceeding.');
        }
    });
    });
}
// Initialize functions
goToOrder();
orderSumFunction();

getDeliveryOption();
getdeliveryFee();








/*
export let shoppingSummary = JSON.parse(localStorage.getItem('shopping'));
shoppingSummary = shoppingSummary || [{total:0, location: 'Nairobi', option: 'standard', charges: 0}];
saveShopping();

function saveShopping() {
    localStorage.setItem('shopping', JSON.stringify(shoppingSummary));
}
let grandTotal;
let deliveryLocation;
let deliveryCharge;
let deliveryOption;  

export function orderSumFunction (){
    let allTotals = 0;
    const totals = document.querySelector('#total-amount');
    const totalDue = document.querySelector('#total-due-amount');

    cart.cartitems.forEach((item) => {
        allTotals += item.fullProduct.price * item.itemQuantity;
    });
    const taxedTotal = allTotals * 0.1;
    grandTotal = formarPrice(allTotals + taxedTotal);
    totals.innerHTML = 'Ksh ' + formarPrice(allTotals);
    totalDue.innerHTML = 'Ksh ' + grandTotal; 
    shoppingSummary.total = grandTotal;    
}

export function getDeliveryOption () {
    document.querySelectorAll('input[name="delivery"]').forEach((radio) => {
        radio.addEventListener("change", (item) => {
            deliveryOption = item.target.value;
            console.log(deliveryOption);
            shoppingSummary.option = deliveryOption;
           
        });
    });
}

export function getdeliveryFee (){
    const locationOptions = document.querySelector('#location');

    const deliveryFeeCont = document.querySelector('#delivery-fee');
    deliveryFee(deliveryLocation);

    locationOptions.addEventListener('change' , (location) => {
        deliveryLocation = location.target.value;

        shoppingSummary.location = deliveryLocation;
        deliveryCharge = deliveryFee (deliveryLocation);
        deliveryFeeCont.innerHTML = 'Delivery Fee: Ksh ' + deliveryCharge;
        
        console.log(deliveryLocation + deliveryCharge);
        shoppingSummary.charges = deliveryCharge;
    });
    return deliveryCharge, deliveryLocation;
}
function goToOrder (){
    document.querySelector('#checkout-btn').addEventListener('click', () => {
        if(grandTotal && deliveryCharge && deliveryLocation && deliveryOption){
            console.log('all good');
        }
        else {
            
            console.log('none selected' + grandTotal + deliveryCharge + deliveryLocation + deliveryOption);
        }
    });
}
console.log(shoppingSummary);
goToOrder();
orderSumFunction();
getDeliveryOption();
getdeliveryFee();*/