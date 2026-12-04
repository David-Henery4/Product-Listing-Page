import { useStore } from "@nanostores/react";
import { cartItems, cartCount } from "../stores/cartStore";
import CartItem from "./cart-items/CartItem";
import type { PropsWithChildren } from "react";
import CartFooter from "./cart-items/CartFooter";
import ConfirmationModal from "./modal/ConfirmationModal";
import { useRef } from "react";

const Cart = ({ children }: PropsWithChildren) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const items = useStore(cartItems);
  const count = useStore(cartCount);

  return (
    <>
      <section className="w-full h-fit p-6 bg-white rounded-xl laptop:col-start-9 laptop:col-end-13">
        <div>
          <h2 className="text-2xl font-bold text-red">
            Your cart (<span id="cart-count">{count}</span>)
          </h2>
        </div>

        <div className="mt-6">
          {items.length > 0 ? (
            <>
              <ul>
                {items.map((itemData, i) => {
                  return (
                    <li
                      key={i}
                      className="py-4 first:pt-0 border-b border-rose-100"
                    >
                      <CartItem {...itemData} />
                    </li>
                  );
                })}
              </ul>
              <CartFooter dialogRef={dialogRef} />
            </>
          ) : (
            children
          )}
        </div>
      </section>
      <ConfirmationModal dialogRef={dialogRef} />
    </>
  );
};

export default Cart;
