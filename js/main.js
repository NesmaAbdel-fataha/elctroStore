//1-add item in card
var all_products_json;
var itemsInCart = document.querySelector(".items-in-cart")
let product_cart =[];
/** ADD TO ARRAY*/
function addToCart(id , btn){
product_cart.push(all_products_json[id])
btn.classList.add("active")
console.log(product_cart)

getCartItems()
}
let countItem = document.querySelector(".count-item")
let priceCartHead = document.querySelector(".price-cart-head")

let countItemCart = document.querySelector(".count-item-cart")
let priceCartTotal = document.querySelector(".price-cart-total")



/**ADD TO CART */
function getCartItems(){
    let totalPrice = 0;
    let items_c ="";
    for (let i = 0; i < product_cart.length; i++) {
        items_c +=`<div class="item-cart">
            <img src="${product_cart[i].img}" alt="">
            <div class="content">
                <h4>${product_cart[i].name}</h4>
                <p class="price-cart">${product_cart[i].price}</p>
            </div>
            <button onclick="removeFromCart(${i})" class="delete-item"><i class="bi bi-trash-fill"></i></button>
             </div>
`
    

totalPrice += product_cart[i].price
    }

    itemsInCart.innerHTML = items_c

    priceCartHead.innerHTML ='$'+ totalPrice
    countItem.innerHTML = product_cart.length

    countItemCart.innerHTML = `(${product_cart.length}Item in cart)`
    priceCartTotal.innerHTML = '$'+ totalPrice

}


function removeFromCart(index){
product_cart.splice(index ,1)
getCartItems()

let addToCartButtons = document.querySelectorAll(".bi-cart-plus-fill")
for (let i = 0; i < addToCartButtons.length; i++) {
    addToCartButtons[i].classList.remove("active")

    product_cart.forEach(product =>{
        if(product.id==i){
            addToCartButtons[i].classList.add("active")
        }
    })
}
}