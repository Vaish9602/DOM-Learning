const product= document.querySelector("#product");
const price = document.querySelector("#price")
const productType= document.querySelector("#productType")
const priceType=document.querySelector("#priceType")
const btn= document.querySelector("#changePrice");
btn.addEventListener("click",()=>{
    
    product.setAttribute("data-product",productType.value);
    price.setAttribute("data-price", priceType.value)
    product.textContent = product.getAttribute("data-product")
    price.textContent=price.getAttribute("data-price")
    
})