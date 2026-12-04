import confirmedIcon from "../../images/icon-order-confirmed.svg";
import { useStore } from "@nanostores/react";
import { cartItems, cartCount } from "../../stores/cartStore";

type ConfirmationModalProps = {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
};

const ConfirmationModal = ({ dialogRef }: ConfirmationModalProps) => {
  const items = useStore(cartItems);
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
            <li className="py-4 first:pt-0 border-b border-rose-100">
              {/* <ConfirmedItem
            name="Vanilla Bean Crème Brûlée"
            price="7.00"
            quantity="4"
            thumbnail={placeholderThumbnail}
            total="28.00"
          /> */}
            </li>
            <li className="py-4 first:pt-0 border-b border-rose-100">
              {/* <ConfirmedItem
            name="Vanilla Panna Cotta"
            price="6.50"
            quantity="2"
            thumbnail={placeholderThumbnail}
            total="13.00"
          /> */}
            </li>
          </ul>

          <div className="mt-6 flex justify-between items-center gap-2">
            <h3 className="text-sm text-rose-900 font-normal">Order Total</h3>
            <p className="text-2xl text-rose-900 font-bold">$46.50</p>
          </div>
        </div>

        <button onClick={() => dialogRef.current?.close()} className="w-full rounded-full p-4 text-base font-semibold text-white bg-red hover:cursor-pointer">
          Start New Order
        </button>
        {/* <button
      commandfor="my-dialog"
      command="close"
      className="w-full rounded-full p-4 text-base font-semibold text-white bg-red hover:cursor-pointer"
    >
      Start New Order
    </button> */}
      </div>
    </dialog>
  );
};

export default ConfirmationModal;
