import formatCurrency from "../../helpers/formatCurrency"
import { cartTotal } from "../../stores/cartStore"

type ConfirmedItemProps = {
  thumbnail: string;
  name: string;
  quantity: number;
  price: number;
}

const ConfirmedItem = ({name, price, quantity, thumbnail }: ConfirmedItemProps) => {

  const total = price * quantity

  return (
    <div className="w-full flex justify-start items-center gap-4">
      <div className="w-12 h-12 rounded-sm overflow-hidden">
        <img
          className="w-full h-full object-cover object-center"
          src={thumbnail}
          alt={`${name} thumbnail`}
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-rose-900">{name}</h3>
        <div className="mt-2 flex justify-start items-center gap-2">
          <p className="text-sm font-semibold text-red">{quantity}x</p>
          <p className="text-sm font-normal text-rose-500">@ {formatCurrency(price)}</p>
        </div>
      </div>

      <div className="ml-auto">
        <p className="text-base font-semibold text-rose-900">{formatCurrency(total)}</p>
      </div>
    </div>
  );
}

export default ConfirmedItem