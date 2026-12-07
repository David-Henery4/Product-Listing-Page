# Product list with cart

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)


## Overview

### The challenge

Users are able to:

- Add items to the cart and remove them
- Increase/decrease the number of items in the cart
- See an order confirmation modal when they click "Confirm Order"
- Reset their selections when they click "Start New Order"
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![Desktop size screenshot](./public/images/screenshots/screenshot-fullsize.png)

### Links

- Solution URL: [Frontend Mentor Solution](https://www.frontendmentor.io/challenges/product-list-with-cart-5MmqLVAp_d)
- Live Site URL: [Product Listing Page](https://product-desserts-listing-page.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [AstroJS](https://astro.build/) - Javascript Framework
- [React](https://reactjs.org/) - JS library
- [TailwindCSS](https://tailwindcss.com/) - CSS Utility library


### What I learned

There were two things I learn't building this project, using a package called "nanostores" which is a small lightweight state manager to handle the small cart state. Then using react components within AstroJS for the first time to build the small interactive elements that a cart functionality needs.

* **Nanostores**
  Is a small state manager, that has zero dependencies, which makes it perfect to use for a small project like this. It has all sorts of different features ranging from very basic to more advanced, such as working with data fetching and router implementation. 

  For this project, because I only really needed it for basic functionality, I used it to handle the cart state in the store, to share the state in different components without prop drilling & to have the state persist between refreshes. It also has the ability to sync computed state to the store, which allows tracking a value when it has been changed, which is super helpful for when we need to render the most current value.

  I feel this was the perfect library to use for a project of this size and it seems like a library I might have to revisit again when working with bigger project in the future.

* **React components in AstroJS**
  I've used React before & I've used AstroJS before but this is the first time I've taken advantage of being able to use React components within AstroJS.

  I choose to use React components with Astro because it allowed me to add interactive components to an otherwise static site, only when I needed that interactivity, for example the cart itself.
  The main benefit I feel is that it was much easier to handle and encapsulate the state within the component it self, rather than handling it through a script, and it also made it easier to then render and update the data to the component directly rather than using DOM manipulation that you would have to do if it was a vanilla Javascipt project.

  Also the way Astro handles react components, it still renders that component inititially as static HTML but when it loads, it then gets hydrated with the script on the client which makes it become interactive. This sort of behaviour gives me the best of both worlds, which keeps the HTML as static as possible while also making certain components interactive when needed. 
  
  I can imagine this could be a really powerful setup on bigger projects where things like SEO & SSG or SSR is more important, where you can have the main parts of the site rendered on the server and/or kept static and have only certain components hydrated for interactivity when needed.

*The cart store script used to interact with the state:*

```ts
import { persistentAtom } from "@nanostores/persistent";
import { computed } from "nanostores";
import { getProductImage } from "../utils/resolveImage";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  thumbnail: string;
};

export const cartItems = persistentAtom<CartItem[]>("shopping-cart", [], {
  encode: JSON.stringify,
  decode: JSON.parse,
});

// Add an item
export function addToCart(product: Omit<CartItem, "quantity">) {
  const reslovedThumbnail = getProductImage(product.thumbnail);
  if (!reslovedThumbnail) return;

  const currentCart = cartItems.get();

  const existingItem = currentCart.find((item) => item.id === product.id);

  if (existingItem) {
    cartItems.set(
      currentCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  } else {
    cartItems.set([
      ...currentCart,
      { ...product, thumbnail: reslovedThumbnail, quantity: 1 },
    ]);
  }
}

// Remove an item
export function removeFromCart(id: string) {
  cartItems.set(cartItems.get().filter((item) => item.id !== id));
}

// Update quantity
export function updateQuantity(id: string, quantity: number) {
  if (!Number.isInteger(quantity) || quantity < 1) return;

  cartItems.set(
    cartItems
      .get()
      .map((item) => (item.id === id ? { ...item, quantity } : item)),
  );
}

// Clear cart
export function clearCart() {
  cartItems.set([]);
}

// Derived state
export const cartCount = computed(cartItems, (items) =>
  items.reduce((total, item) => total + item.quantity, 0),
);

export const cartTotal = computed(cartItems, (items) =>
  items.reduce((total, item) => total + item.price * item.quantity, 0),
);

```

### Continued development

As I mentioned above, I feel like nanostores is a library I might have to revisit again and maybe combining it with AstroJS with react components could be an interesting stack to perhaps use when working on a bigger project in the future.

### Useful resources

- [AstroJS | Documentation](https://docs.astro.build/en/getting-started/)

- [Nanostores | Documentation/GitHub](https://github.com/nanostores/nanostores)

- [Nanostores/react | Documentation/NPM package](https://www.npmjs.com/package/@nanostores/react)

- [TailwindCSS | Documentation](https://www.example.com)


## Author

- Website - [David Henery | Portfolio](https://www.djhwebdevelopment.com/)
- Frontend Mentor - [@David-Henery4](https://www.frontendmentor.io/profile/David-Henery4)
- LinkedIn - [David Henery](https://www.linkedin.com/in/david-henery-725458241/)




