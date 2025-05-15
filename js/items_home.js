fetch('js/items.json')
          .then(response => response.json())
          .then(data =>{
           // console.log(data)
const swiper_items_sale = document.getElementById("swiper_items_sale")

const otherProductSwiper = document.getElementById("other-product-swiper")
const otherProductSwiper2 = document.getElementById("other-product-swiper2")
 all_products_json = data
data.forEach(product => {
  if(product.old_price){
    const present_disc = Math.floor((product.old_price - product.price)/product.old_price * 100)
    swiper_items_sale.innerHTML +=`<div class="product swiper-slide">
    <div class="icons">
       <span><i onclick="addToCart(${product.id}, this)" class="bi bi-cart-plus-fill"></i></span> 
        <span><i class="bi bi-heart-fill"></i></span>
       <span><i class="bi bi-share-fill"></i></span> 
    </div>
            <span class="sale-present">%${present_disc}</span>
    
            <div class="img-product">
                <img src="${product.img}" alt="img">
                <img class="img-hover" src="${product.img_hover}" alt="img">
            </div>
            <h3 class="name-product"><a href="#">${product.name}</a></h3>
            <div class="stars">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
            </div>
    <div class="price">
        <p><span>$${product.price}</span></p>
        <p class="old-price">$${product.old_price}</p>
    </div>
    
        </div>`
  }
});


data.forEach(product => {

     
      otherProductSwiper.innerHTML +=`<div class="product swiper-slide">
      <div class="icons">
         <span><i onclick="addToCart(${product.id}, this)" class="bi bi-cart-plus-fill"></i></span> 
          <span><i class="bi bi-heart-fill"></i></span>
         <span><i class="bi bi-share-fill"></i></span> 
      </div>
             
              <div class="img-product">
                  <img src="${product.img}" alt="img">
                  <img class="img-hover" src="${product.img_hover}" alt="img">
              </div>
              <h3 class="name-product"><a href="#">${product.name}</a></h3>
              <div class="stars">
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
              </div>
      <div class="price">
          <p><span>$${product.price}</span></p>
          
      </div>
      
          </div>`
   
  });
  

  data.forEach(product => {

     
    otherProductSwiper2.innerHTML +=`<div class="product swiper-slide">
    <div class="icons">
       <span><i onclick="addToCart(${product.id}, this)" class="bi bi-cart-plus-fill"></i></span> 
        <span><i class="bi bi-heart-fill"></i></span>
       <span><i class="bi bi-share-fill"></i></span> 
    </div>
           
            <div class="img-product">
                <img src="${product.img}" alt="img">
                <img class="img-hover" src="${product.img_hover}" alt="img">
            </div>
            <h3 class="name-product"><a href="#">${product.name}</a></h3>
            <div class="stars">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
            </div>
    <div class="price">
        <p><span>$${product.price}</span></p>
        
    </div>
    
        </div>`
 
});
          }
            
          )