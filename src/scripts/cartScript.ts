import { addToCart, cartCount, cartItems } from "../stores/cartStore";

const productsContainerElement = document.querySelector(".productsContainer");
const dessertCardImage = document.querySelectorAll(".dessert-image");

productsContainerElement?.addEventListener("click", (e) => {
  if (!(e.target instanceof HTMLButtonElement)) return;
  const productBtn = e.target.closest(".product-btn");

  if (!(productBtn instanceof HTMLButtonElement)) return;
  const { id, name, price, thumbnail } = productBtn.dataset;

  if (!id || !name || !price || !thumbnail) return;

  addToCart({
    id,
    name,
    price: Number(price),
    thumbnail,
  });
});


cartItems.subscribe((items) => {
  [...dessertCardImage].map((imageContainerElement) => {
    if (!(imageContainerElement instanceof HTMLDivElement)) return;
    const {id} = imageContainerElement.dataset
    if (!id) return
    const currentItem = items.find((activeItem) => activeItem.id === id)
    if (!currentItem){
      imageContainerElement.style.border = "2px solid #fff";
      return; 
    }
    imageContainerElement.style.border = "2px solid hsl(14 86% 42%)";
  })
})