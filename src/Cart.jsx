import { useDispatch, useSelector } from "react-redux";
import Header from "./Header";
import {
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  removeFromCart,
} from "./redux/cartSlice";
import { Link } from "react-router-dom";

function Cart() {

  const cartItems = useSelector((state) => state.cart.items);

console.log("Cart Items:", cartItems);
  const dispatch = useDispatch();

  
const cartSubtotal = cartItems.reduce(
  (total, item) =>
    total +
    Number(item.price.replace("$", "")) * item.quantity,
  0   
);

console.log("Cart Items:", cartItems);

cartItems.forEach((item) => {
  console.log(
    Number(item.price.replace("$", "")),
    item.quantity,
    Number(item.price.replace("$", "")) * item.quantity
  );
});

  return (
    <>
      <Header />
      <div className="breadcrumb pt-40 pb-20  bg-[#f4f5f7]">
        <div className="container mx-auto md:px-5">
          <div className="2xl:flex 2xl:items-center 2xl:justify-between 2xl:mx-36  max-sm:flex max-sm:flex-col max-sm:items-center md:flex md:justify-between md:items-center">
            <div>
              <h1 className="text-[36px] font-semibold max-sm:mb-[15px]">
                Cart
              </h1>
            </div>
            <div>
              <ul className="flex text-sm font-semibold">
                <a href="/">
                  <li>HOME</li>
                </a>
                <li className="px-2">/</li>
                <li className="text-[#777777]">CART</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="cart border-b border-[#ededed] lg:pt-[80px] md:py-[60px] py-[30px] lg:pb-[100px] md:pb-[80px] pb-[50px]">
        <div className="container mx-auto">
          {cartItems.length === 0 && (
          <div className="empty-cart flex flex-col items-center">
            <span className="icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="170"
                height="170"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-shopping-cart-icon lucide-shopping-cart"
              >
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
            </span>
            <p className="text-[20px]">Your cart is currently empty</p>
            <div className="btn-wrap pt-[25px]">
              <a
                href="/products"
                className="inline-flex items-center bg-black text-white h-[46px] px-[42px] transition-all hover:bg-[#222222]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-left-icon lucide-arrow-left mr-[5px]"
                >
                  <path d="m12 19-7-7 7-7" />
                  <path d="M19 12H5" />
                </svg>
                Continue Shopping
              </a>
            </div>
          </div>
          )}
          {cartItems.length > 0 && (
          <div className="cart-card overflow-x-auto mx-38 py-[90px]">
            <table className="cart-table bg-[#f4f5f7] text-sm w-full text-left">
              <thead className="text-[18px]">
                <tr>
                  <th
                    scope="col"
                    className="w-[590px] font-medium product-name py-3 first:pl-[100px]"
                  >
                    Product
                  </th>
                  <th
                    scope="col"
                    className="w-[187px] font-medium product-price py-3 first:pl-[100px]"
                  >
                    Price
                  </th>
                  <th
                    scope="col"
                    className="font-medium product-quantity py-3 first:pl-[100px]"
                  >
                    Quantity
                  </th>
                  <th
                    scope="col"
                    className="font-medium product-total py-3 first:pl-[100px]"
                  >
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, index) => (
                <tr  key={item.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                  <td className="py-[30px] pr-[25px] flex items-center font-medium text-gray-900 dark:text-white whitespace-nowrap">
                    <a href="#" className="product-img w-[100px]">
                      <img
                        src={item.image}
                        className="w-[74px]"
                        alt="product-img"
                      />
                    </a>
                    <h2 className="product-name ">
                      <a
                        href="#"
                        className="text-[14px] transition-all hover:text-[#dcb14a] text-white"
                      >
                        {item.name}
                      </a>
                    </h2>
                  </td>
                  <td className="py-[30px] text-white">{item.price}</td>
                  <td className="py-[30px]">
                    <div className="relative inline-flex mr-[15px]">
                      <div className="flex justify-center w-[120px]">
                        <button
                          type="button"
                          onClick={() => dispatch(decreaseQuantity(item.id))}
                          className="cursor-pointer text-center absolute dec top-1/2 -translate-y-1/2 left-[4px]"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="lucide lucide-minus-icon lucide-minus"
                          >
                            <path d="M5 12h14" />
                          </svg>
                        </button>
                        <input
                          type="number"
                          className="qty-input outline-none text-center w-[100px] px-[15px] h-[46px] leading-[40px] bg-white"
                          value={item.quantity}
                        ></input>
                        <button
                          type="button"
                          onClick={() => dispatch(increaseQuantity(item.id))}
                          className="cursor-pointer text-center absolute inc top-1/2 -translate-y-1/2 right-[4px]"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="lucide lucide-plus-icon lucide-plus"
                          >
                            <path d="M5 12h14" />
                            <path d="M12 5v14" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="py-[30px]">
                    <a className="text-white">${Number(item.price.replace("$", "")) * item.quantity}</a>
                  </td>
                  <td className="py-[30px] text-right">
                    <button type="button"
                    onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokewidth="0"
                        viewBox="0 0 512 512"
                        class="text-white text-[24px] cursor-pointer transition-all hover:text-red-600"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fill="none"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="32"
                          d="M368 368L144 144m224 0L144 368"
                        ></path>
                      </svg>
                    </button>
                  </td>
                </tr>
                 ))}
              </tbody>
            </table>
            <div className="group-btn flex justify-between pt-[50px]">
              <a
                href="#"
                className="inline-flex items-center bg-black text-white h-[46px] sm:px-[42px] px-[12px] transition-all hover:bg-[#222222]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-left-icon lucide-arrow-left mr-[5px]"
                >
                  <path d="m12 19-7-7 7-7" />
                  <path d="M19 12H5" />
                </svg>
                Continue Shopping
              </a>
              <div className="btn-wrap">
                <button
                  type="button"
                  onClick={() => dispatch(clearCart())}
                  className=" cursor-pointer inline-flex items-center border border-black h-[46px] sm:px-[42px] px-[12px] transition-all hover:bg-[#222222] hover:text-white"
                >
                  Clear Cart
                </button>
              </div>
            </div>
            <div className="cart-info pt-[50px]">
              <div className="grid grid-cols-12 md:gap-x-[30px] max-lm:gap-y-[30px]">
                <div className="md:col-span-6 col-span-12">
                  <div className="coupon flex flex-col lg:max-w-[400px]">
                    <h2 className="title text-[18px] mb-[30px]">
                      Coupon Discount
                    </h2>
                    <p className="desc mb-[15px]">
                      Enter your coupon code if you have one.
                    </p>
                    <input
                      type="text"
                      placeholder="Coupon code"
                      className="border border-[#cccccc] outline-none p-[15px_15px_13px]"
                    ></input>
                    <div className="btn-wrap inline-flex items-center pt-[30px]">
                      <button
                        type="submit"
                        className="cursor-pointer border border-black h-[46px] px-[42px] transition-all hover:bg-[#222222] hover:text-white"
                      >
                        Apply coupon
                      </button>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-6 col-span-12">
                  <div className="cart-subtotal lg:max-w-[400px] ml-auto">
                    <div className="border border-[#bfbfbf] bg-[#f9f9f9] px-[30px]">
                      <ul className="content py-[30px]">
                        <li className="item flex justify-between border-b border-[#cdcdcd] pb-[16px] mb-[17px]">
                          <span className="font-bold">Subtotal:</span>
                          <span>${cartSubtotal.toFixed(2)}</span>
                        </li>
                        <li className="item flex justify-between">
                          <span className="font-bold">Total:</span>
                          <span>${cartSubtotal.toFixed(2)}</span>
                        </li>
                      </ul>
                    </div>
                    <div className="btn-wrap flex justify-center pt-[30px]">
                      <Link
                        to="/checkout"
                        className="bg-black text-white h-[46px] leading-[46px] w-full text-center px-[42px] transition-all hover:bg-[#222222]"
                      >
                        Proceed to checkout
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          )}
        </div>
      </div>
    </>
  );
}
export default Cart;
