import { IoSearch } from "react-icons/io5";
import { LuLeaf, LuShoppingBag } from "react-icons/lu";
import { MdFastfood } from "react-icons/md";
import { PiForkKnife } from "react-icons/pi";
import { useContext, useEffect } from "react";
import { dataContext } from "../context/UserContext";
import { food_items } from "../food";
import { useSelector } from "react-redux";
export default function Nav() {
  const { input, setInput, category, setCategory, showCart, setShowCart } =
    useContext(dataContext);
  useEffect(() => {
    const newList = food_items.filter(
      (item) =>
        item.food_name.includes(input) ||
        item.food_name.toLowerCase().includes(input),
    );
    setCategory(newList);
  }, [input]);
  const items = useSelector((state) => state.cart);
  return (
    <header className="grid w-full grid-cols-[60px_minmax(0,1fr)_60px] items-center gap-3 px-3 py-3 sm:gap-5 sm:px-5 md:px-8">
      <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-md bg-white shadow-xl">
        <MdFastfood className="h-[30px] w-[30px] text-green-500" />
      </div>
      <div className="flex min-w-0 flex-col items-center gap-2">
        <div className="flex items-center gap-2" aria-label="CraveCart">
          <div
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-green-100 bg-white text-green-600 shadow-sm"
            aria-hidden="true"
          >
            <PiForkKnife className="h-6 w-6" />
            <LuLeaf className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-white p-0.5 text-green-500" />
          </div>
          <span className="whitespace-nowrap text-[22px] font-extrabold tracking-tight sm:text-[26px]">
            <span className="text-gray-800">Crave</span>
            <span className="text-green-600">Cart</span>
          </span>
        </div>
        <form
          className="flex h-12 w-full min-w-0 items-center gap-2 rounded-md bg-white px-3 shadow-md sm:h-14 sm:gap-5 sm:px-5"
          onSubmit={(e) => e.preventDefault()}
        >
          <IoSearch className="h-5 w-5 shrink-0 text-green-500" />
          <input
            type="text"
            placeholder="Search Items..."
            className="w-full min-w-0 text-[14px] outline-none sm:text-[20px]"
            onChange={(e) => setInput(e.target.value)}
            value={input}
          />
        </form>
      </div>
      <div
        className="relative flex h-[60px] w-[60px] shrink-0 cursor-pointer items-center justify-center rounded-md bg-white shadow-xl"
        onClick={() => {
          setShowCart(true);
        }}
      >
        <span className="absolute right-2 top-0 text-[18px] font-bold text-green-500">
          {items.length}
        </span>
        <LuShoppingBag className="h-[30px] w-[30px] text-green-500" />
      </div>
    </header>
  );
}
