import{ products} from "./products.js";
import { formarPrice, shortDescription, updateCartQuantity } from "./utilities.js";


class Cart {
    cartitems;
    #localkey;

    constructor(localkey){
        this.#localkey = localkey;
        this.loadFromStorage();
    }
    loadFromStorage (){
        this.cartitems = JSON.parse(localStorage.getItem(this.#localkey)) || [];    
    }
  
    saveToStorage() {
        localStorage.setItem(this.#localkey, JSON.stringify(this.cartitems));
        updateCartQuantity();
    }
    addToCart(prodId) {
        let matchingItem;
        let fullProduct;
        let itemQuantity = 1;
    
        products.forEach((product) => {
            if(product.id === prodId){
                
                fullProduct = product;           
            }
        }); 
        
        this.cartitems.forEach((item) => {
            if(item.fullProduct.id === prodId) {
                matchingItem = item;
            }
        });
            if(matchingItem){
                matchingItem.itemQuantity += 1;
            }
            else{
                this.cartitems.push({
                    fullProduct,
                    cartquantity: 1,
                    itemQuantity
                });
                console.log('newly added');
            }       
            this.saveToStorage();
    }  
}

export const cart = new Cart('cart');
















   
