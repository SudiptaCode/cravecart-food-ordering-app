import Nav from "../components/Nav";
import Categories from "../Category";
import Card from "../components/Card";
import { food_items } from "../food";
import { useContext } from "react";
import { dataContext } from "../context/UserContext";
import { RxCross2 } from "react-icons/rx";
import { FaRegSadTear } from "react-icons/fa";
import Card2 from "../components/Card2";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function Home() {
  const { input, category, setCategory, showCart, setShowCart } =
    useContext(dataContext);
  function filter(selectedCategory) {
    if (selectedCategory === "All") {
      setCategory(food_items);
    } else {
      let newList = food_items.filter(
        (item) => item.food_category === selectedCategory,
      );
      setCategory(newList);
    }
  }

  const items = useSelector((state) => state.cart);

  const subtotal = items.reduce(
    (total, item) => total + item.qty * item.price,
    0,
  );
  const deliveryFee = 20;
  const taxes = (subtotal * 0.5) / 100;
  const total = Math.floor(subtotal + deliveryFee + taxes);

  return (
    <div className="bg-slate-200 w-full min-h-screen">
      <Nav />
      {!input ? (
        <div className="flex flex-wrap justify-center items-center gap-5 w-[100%]">
          {Categories.map((item) => {
            return (
              <div
                key={item.id}
                className="w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 justify-start text-[20px] font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-green-200 cursor-pointer transition-all duration-200"
                onClick={() => filter(item.name)}
              >
                {item.icon}
                {item.name}
              </div>
            );
          })}
        </div>
      ) : null}
      <div className="w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-8">
        {category.length > 0 ? (
          category.map((item) => (
            <Card
              key={item.id}
              name={item.food_name}
              image={item.food_image}
              price={item.price}
              id={item.id}
              type={item.food_type}
            />
          ))
        ) : (
          <div className="flex flex-col items-center gap-3 pt-5 text-center text-2xl font-semibold">
            <FaRegSadTear className="h-12 w-12 text-green-500" />
            No dish found
          </div>
        )}
      </div>
      <div
        className={`fixed inset-y-0 right-0 z-50 flex h-dvh w-full max-h-dvh flex-col overflow-y-auto bg-white p-4 shadow-xl transition-transform duration-500 md:w-[40vw] md:p-6 ${showCart ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className="flex w-full shrink-0 items-center justify-between">
          <span className="text-green-400 text-[18px] font-semibold">
            order items
          </span>
          <RxCross2
            className="w-[30px] h-[30px] text-green-400 text-[18px] font-semibold cursor-pointer hover:text-gray-600"
            onClick={() => {
              setShowCart(false);
            }}
          />
        </header>
        {items.length > 0 ? (
          <>
            <div className="mt-6 flex w-full shrink-0 flex-col gap-4">
              {items.map((item) => (
                <Card2
                  key={item.id}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  id={item.id}
                  qty={item.qty}
                />
              ))}
            </div>
            <div className="mt-4 flex w-full shrink-0 flex-col gap-3 border-y-2 border-gray-400 p-4">
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-600 font-semibold ">
                  subtotal
                </span>
                <span className="text-green-400 font-semibold text-lg">
                  Rs {subtotal}/-
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-600 font-semibold ">
                  Delivery Fee
                </span>
                <span className="text-green-400 font-semibold text-lg">
                  Rs {deliveryFee}/-
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-600 font-semibold ">
                  Taxes
                </span>
                <span className="text-green-400 font-semibold text-lg">
                  Rs {taxes}/-
                </span>
              </div>
            </div>
            <div className="flex w-full shrink-0 items-center justify-between p-4">
              <span className="text-2xl text-gray-600 font-semibold ">
                Total
              </span>
              <span className="text-green-400 font-semibold text-2xl">
                Rs {total}/-
              </span>
            </div>
            <button
              className="mb-1 w-full shrink-0 rounded-lg bg-green-300 p-3 text-white transition-all hover:bg-green-500 md:w-4/5 md:self-center"
              onClick={() => {
                toast.success("Order Placed..");
              }}
            >
              Place Order
            </button>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center pt-5 text-center text-2xl font-semibold text-green-500">
            Empty Cart
          </div>
        )}
      </div>
    </div>
  );
}
