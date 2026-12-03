import removeIcon from "../../images/icon-remove-item.svg";
import formatCurrency from "../../helpers/formatCurrency";
import { removeFromCart } from "../../stores/cartStore";

type CartItemProps = {
  name: string;
  // thumbnail: string;
  quantity: number;
  price: number;
  id: string;
};

const CartItem = ({
  name,
  price,
  quantity,
  id
  // thumbnail,
}: CartItemProps) => {

  

  const total = price * quantity

  return (
    <div className="w-full flex justify-between items-center gap-2">
      <div className="flex flex-col justify-center items-start">
        <div>
          <h3 className="text-sm font-semibold text-rose-900">{name}</h3>
        </div>
        <div className="mt-2 flex justify-start items-center gap-4">
          <p className="text-sm font-semibold text-red">{quantity}x</p>
          <div className="flex justify-start items-center gap-2">
            <p className="text-sm font-normal text-rose-500">
              @{formatCurrency(price)}
            </p>
            <p className="text-sm font-semibold text-rose-500">
              {formatCurrency(total)}
            </p>
          </div>
        </div>
      </div>
      <div>
        <button onClick={() => removeFromCart(id)} className="hover:cursor-pointer">
          <span className="sr-only">Remove item</span>
          <span className="grid place-items-center p-1 rounded-full border border-rose-400">
            <img src={removeIcon.src} alt="" />
          </span>
        </button>
      </div>
    </div>
  );
};

export default CartItem;
