import confirmedIcon from "../../images/icon-order-confirmed.svg";
import { useStore } from "@nanostores/react";
import { cartItems, cartTotal, clearCart } from "../../stores/cartStore";
import ConfirmedItem from "./ConfirmedItem";
import formatCurrency from "../../helpers/formatCurrency";

type ConfirmationModalProps = {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
};

const ConfirmationModal = ({ dialogRef }: ConfirmationModalProps) => {
  const items = useStore(cartItems);
  const total = useStore(cartTotal);

  const handleConfirmation = () => {
    dialogRef.current?.close();
    clearCart()
  }

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      id="dialog-modal"
      className="backdrop:bg-black/50 w-full max-w-172 bg-white rounded-xl p-10 fixed top-1/2 left-1/2 -translate-1/2 laptop:max-w-148"
    >
      <div className="grid gap-8">
        <div>
          <img src={confirmedIcon.src} alt="order confirmed icon" />
          <div>
            <h3 className="text-[40px] font-bold text-rose-900">
              Order Confirmed
            </h3>
            <p className="text-base font-light text-rose-500">
              We hope you enjoy your food!
            </p>
          </div>
        </div>

        <div className="w-full p-6 bg-rose-50 rounded-lg">
          <ul className="w-full">
            {items.map((itemData, i) => {
              return (
                <li key={i} className="py-4 first:pt-0 border-b border-rose-100">
                  <ConfirmedItem {...itemData} />
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex justify-between items-center gap-2">
            <h3 className="text-sm text-rose-900 font-normal">Order Total</h3>
            <p className="text-2xl text-rose-900 font-bold">
              {formatCurrency(total)}
            </p>
          </div>
        </div>

        <button
          onClick={handleConfirmation}
          className="w-full rounded-full p-4 text-base font-semibold text-white bg-red hover:cursor-pointer"
        >
          Start New Order
        </button>
      </div>
    </dialog>
  );
};

export default ConfirmationModal;
