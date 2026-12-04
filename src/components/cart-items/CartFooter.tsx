import formatCurrency from "../../helpers/formatCurrency";
import { cartTotal} from "../../stores/cartStore";
import { useStore } from "@nanostores/react";

type CartFooterProps = {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
};

const CartFooter = ({dialogRef}:CartFooterProps) => {
  const total = useStore(cartTotal)
  return (
    <div className="w-full mt-6 grid gap-6">
      <div className="w-full py-1.5 flex justify-between items-center gap-2">
        <h4 className="text-sm font-normal text-rose-900">Order Total</h4>
        <p className="text-2xl font-bold text-rose-900">
          {formatCurrency(total)}
        </p>
      </div>

      <div className="p-4 rounded-lg bg-rose-50">
        <p className="text-sm font-normal text-rose-900">
          This is a{" "}
          <strong className="text-sm font-semibold text-rose-900">
            carbon-neutral
          </strong>{" "}
          delivery
        </p>
      </div>

      <div>
        <button
          id="confirm-btn"
          onClick={() => dialogRef.current?.showModal()}
          // command="show-modal"
          // commandfor="my-dialog"
          className="w-full rounded-full p-4 text-base font-semibold text-white bg-red hover:cursor-pointer"
        >
          Confirm Order
        </button>
      </div>
    </div>
  );
}

export default CartFooter