import { addToCart, cartCount } from "../stores/cartStore";

const productsContainerElement = document.querySelector(".productsContainer");

const cartCountElement = document.getElementById("cart-count");

productsContainerElement?.addEventListener("click", (e) => {
  if (!(e.target instanceof HTMLButtonElement)) return;
  const productBtn = e.target.closest(".product-btn")
  
  if (!(productBtn instanceof HTMLButtonElement)) return;
  const {id, name, price} = productBtn.dataset;
  
  if (!id || !name || !price) return
  
  console.log("id: ", id)
  console.log("name: ", name)
  console.log("price: ", price)

  

})


cartCount.subscribe((count) => {
  if (cartCountElement){
    cartCountElement.textContent = String(count)
  }
})
