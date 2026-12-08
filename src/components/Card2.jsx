import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { IncrementQty, DecremntQty, RemoveItem } from "../redux/cartSlice";
export default function Card2({ name, id, price, image, qty }) {
  const dispatch = useDispatch();
  return (
    <div className="grid w-full shrink-0 grid-cols-[minmax(0,1fr)_auto] gap-3 p-2 shadow-lg">
      <div className="flex min-w-0 items-center gap-2">
        <div className="h-24 w-[40%] shrink-0 overflow-hidden rounded-lg">
          <img src={image} alt={name} className="h-full w-full object-cover" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
          <div className="line-clamp-2 text-left text-sm font-semibold text-gray-600 sm:text-base">
            {name}
          </div>
          <div className="grid h-[35px] w-24 max-w-full shrink-0 grid-cols-3 overflow-hidden rounded-lg border-2 border-green-400 bg-slate-400 text-lg font-semibold shadow-lg">
            <button
              className="flex h-full items-center justify-center bg-white text-green-400 hover:bg-gray-200"
              onClick={() => (qty > 1 ? dispatch(DecremntQty(id)) : 1)}
            >
              -
            </button>
            <span className="flex h-full items-center justify-center bg-slate-200 text-green-400">
              {qty}
            </span>
            <button
              className="flex h-full items-center justify-center bg-white text-green-400 hover:bg-gray-200"
              onClick={() => {
                dispatch(IncrementQty(id));
              }}
            >
              +
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end justify-between gap-3">
        <span className="whitespace-nowrap text-sm font-semibold text-green-400 sm:text-lg">
          Rs {price}/-
        </span>
        <RiDeleteBin6Line
          className="h-[30px] w-[30px] shrink-0 cursor-pointer text-red-400"
          onClick={() => dispatch(RemoveItem(id))}
        />
      </div>
    </div>
  );
}
