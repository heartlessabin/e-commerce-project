import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "./redux/cartSlice";
import { Link } from "react-router-dom";

function CartPage({ isOpen = false, onClick }) {
  useEffect(() => {
    console.log(isOpen);
  }, [isOpen]);

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price.replace("$", "")) * item.quantity,
    0,
  );
  return (
    <>
      <div
        className={
          `cart-inner p-[40px] w-[410px] absolute bg-white h-screen transition-all duration-300 fixed top-0 z-50 max-sm:w-full ` +
          (isOpen ? "right-[0]" : "right-[-800px]")
        }
      >
        <div className="cart-top ml-[-8px]">
          <button onClick={() => onClick(false)}>
            <svg
              stroke="currentColor"
              fill="currentColor"
              stroke-width="0"
              viewBox="0 0 512 512"
              class="text-[#212121] text-[32px] cursor-pointer"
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
        </div>
        {cartItems.length === 0 ? (
          <div className="cart-body pt-[20px]">
            <div>
              <h2 className="text-[20px] font-semibold">
                Your cart is currently empty.
              </h2>
              <ul className="overflow-auto max-h-[205px]"></ul>
            </div>
          </div>
        ) : (
          <div className="mini-cart-body pt-[25px]">
            <div className="container">
              <ul className="overflow-auto max-h-[205px]">
                {cartItems.map((item) => (
                  <li
                    key={item.id}
                    className="item flex items-start justify-between border-b border-[#dddddd] pb-[25px] mb-[20px] last:mb-0 last:pb-0 last:border-b-0"
                  >
                    <div className="item-img">
                      <a href="#" className="product-img">
                        <img src={item.image} className="w-[75px]" />
                      </a>
                    </div>
                    <div className="item-content pl-[20px]">
                      <h3 className="leading-[21px]">
                        <a
                          href="#"
                          className="transition-all text-[15px] font-medium hover:text-[#dcb14a]"
                        >
                          {item.name}
                        </a>
                      </h3>
                      <div className="font-medium text-[15px] leading-[26px]">
                        Qty :
                        <span className="text-[#666666]"> {item.quantity}</span>
                      </div>
                      <div className="font-medium text-[13px] leading-[23px]">
                        Price :
                        <span className="text-[#666666]">{item.price}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="item-remove flex items-start"
                    >
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        stroke-width="0"
                        viewBox="0 0 512 512"
                        class="text-[#212121] text-[16px] cursor-pointer"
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
                  </li>
                ))}
              </ul>
              <div className="mini-cart-subtotal flex justify-between text-[24px] font-medium pt-[40px]">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <ul className="mini-cart-group-btn pt-[40px]">
                <li className="mb-[15px]">
                  <Link
                    to="/cart"
                    className="flex items-center font-medium justify-center border border-[#222222]  w-full h-[50px] transition-all duration-500 hover:bg-[#222222] hover:text-white"
                  >
                    View cart
                  </Link>
                </li>
                <li>
                  <Link
                    to="/checkout"
                    className="flex items-center justify-center border border-[#222222]  w-full h-[50px] bg-[#222222] text-white"
                  >
                    Checkout
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
export default CartPage;
