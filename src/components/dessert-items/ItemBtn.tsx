import type { PropsWithChildren } from "react";
import {
  cartItems,
  removeFromCart,
  updateQuantity,
} from "../../stores/cartStore";
import { useStore } from "@nanostores/react";
import incrementIcon from "../../images/icon-increment-quantity.svg";
import decrementIcon from "../../images/icon-decrement-quantity.svg";

type ItemBtnProps = {
  itemId: string;
  itemName: string;
} & PropsWithChildren;

const ItemBtn = ({ children, itemId, itemName }: ItemBtnProps) => {
  const items = useStore(cartItems);

  const getCurrentItem = (id: string) => {
    const existingItem = items.find((item) => item.id === id);
    if (!existingItem) return null;
    return existingItem;
  };

  const changeItemQuantity = (changeType: "DEC" | "INC", itemId: string) => {
    const currentItem = getCurrentItem(itemId);
    if (!currentItem) return;
    if (changeType === "INC") {
      const newValue = currentItem.quantity + 1;
      updateQuantity(itemId, newValue);
    }
    if (changeType === "DEC") {
      const newValue = currentItem.quantity - 1;
      if (newValue <= 0) {
        removeFromCart(itemId);
      }
      updateQuantity(itemId, newValue);
    }
  };

  return (
    <div className="row-start-2 row-end-4 col-start-1 -col-end-1 grid place-items-center">
      {getCurrentItem(itemId) ? (
        <div className="min-w-40 px-7 py-2.5 inline-flex justify-between items-center gap-2 rounded-full bg-red text-white">
          <button
            onClick={() => changeItemQuantity("DEC", itemId)}
            className="w-5 h-5 grid place-items-center border border-white rounded-full hover:cursor-pointer"
          >
            <img src={decrementIcon.src} alt="deincrement minus symbol" />
            <span className="sr-only">Deincrement Item</span>
          </button>

          <p>
            <span className="sr-only">Item: {itemName} Quantity is </span>
            {getCurrentItem(itemId)?.quantity}
          </p>

          <button
            onClick={() => changeItemQuantity("INC", itemId)}
            className="w-5 h-5 grid place-items-center border border-white rounded-full hover:cursor-pointer"
          >
            <img src={incrementIcon.src} alt="inincrement minus symbol" />
            <span className="sr-only">Increment Item</span>
          </button>
        </div>
      ) : (
        <div>{children}</div>
      )}
    </div>
  );
};

export default ItemBtn;
