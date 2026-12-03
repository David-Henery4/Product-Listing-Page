import { addToCart, cartCount } from "../stores/cartStore";

const productsContainerElement = document.querySelector(".productsContainer");
// Cart UI
const cartCountElement = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items-container");
const emptyCartContainer = document.getElementById("empty-cart-container");



productsContainerElement?.addEventListener("click", (e) => {
  if (!(e.target instanceof HTMLButtonElement)) return;
  const productBtn = e.target.closest(".product-btn");

  if (!(productBtn instanceof HTMLButtonElement)) return;
  const { id, name, price, thumbnail } = productBtn.dataset;

  if (!id || !name || !price || !thumbnail) return;

  console.log("id: ", id);
  console.log("name: ", name);
  console.log("price: ", price);
  console.log("thumb: ", thumbnail);

  addToCart({
    id,
    name,
    price: Number(price),
    thumbnail
  })
})

// empty-cart-container
// cart-items-container

function updateCartItemTotalUI(count: string) {
  if (cartCountElement){
    cartCountElement.textContent = count
  }  
}

function updateCartItemsList (count: number){
  if (cartItemsContainer && emptyCartContainer) {
    if (count > 0){
      cartItemsContainer.style.display = "block"
      emptyCartContainer.style.display = "none"
    } else {
      cartItemsContainer.style.display = "none"
      emptyCartContainer.style.display = "block"
    }
  }
}

cartCount.subscribe((count) => {
  updateCartItemTotalUI(String(count));
  updateCartItemsList(count)
})
