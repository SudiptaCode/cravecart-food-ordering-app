import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from "react-redux";
import { AddItem } from "../redux/cartSlice";
import { toast } from "react-toastify";
export default function Card({ name, image, id, price, type }) {
  const dispatch = useDispatch();
  return (
    <div className="w-[300px] h-[400px] flex flex-col gap-3 rounded-lg border border-transparent bg-white p-3 shadow-lg transition-all duration-300 ease-out hover:-translate-y-1 hover:border-green-400 hover:shadow-xl">
      <div className="w-[100%] h-[60%] overflow-hidden rounded-lg">
        <img src={image} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="text-left text-2xl font-semibold">{name}</div>
      <div className="w-full flex justify-between items-center">
        <div className="text-xl font-bold text-green-500">Rs {price}/-</div>
        <div className="flex items-center gap-2 text-green-500 text-lg font-semibold">
          {type == "veg" ? <LuLeafyGreen /> : <GiChickenOven />}
          <span>{type}</span>
        </div>
      </div>
      <button
        className="w-full p-3 rounded-lg bg-green-300 text-white hover:bg-green-500 transition-all "
        onClick={() => {
          dispatch(AddItem({ id, name, price, image, qty: 1 }));
          toast.success("item added");
        }}
      >
        Add to dish
      </button>
    </div>
  );
}
