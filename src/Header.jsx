import { useState } from "react";
import CartPage from "./CartPage";
import Menu from "./Menu";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";


export default function Header() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
 
   const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );
  console.log(wishlistItems);
  const cartItems = useSelector(
  (state) => state.cart.items
);


  return (
    <header
      id="header"
      className="fixed top-0 left-0 w-full bg-white z-50 border border-[#ededed]"
    >
      {(isCartOpen || isMenuOpen) && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:bg-black/60"
          onClick={() => {setIsCartOpen(false); setIsMenuOpen(false)}}
        />
      )}
      <div className="max-w-7xl mx-auto flex items-center justify-between h-[90px] px-5">
        <div className="input-field max-sm:hidden  border-b w-67">
          <input
            type="search"
            name="search"
            placeholder="Search Anything..."
            className="outline-none focus:outline-none focus:ring-0"
          ></input>
          <button className="ml-14">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-search-icon lucide-search cursor-pointer"
            >
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
          </button>
        </div>
        <div className="logo max-sm:justify-start">
          <Link to="/">
            <img src="/dark-logo.png" className="max-sm:w-20"></img>
          </Link>
        </div>
        <div className="group-icons flex max-sm:justify-end">
          <div className="user-item hover:text-[#dcb14a] p-2">
            <Link to="/login">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-user-round-icon lucide-user-round"
              >
                <circle cx="12" cy="8" r="5" />
                <path d="M20 21a8 8 0 0 0-16 0" />
              </svg>
            </Link>
          </div>
          <div className="wishlist hover:text-[#dcb14a] relative p-2">
            <Link to="/wishlist">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-heart-icon lucide-heart"
              >
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
              <span className="max-sm:right-0 hover:text-black inline-flex absolute right-0 top-5 items-center rounded-full  bg-[#dcb14a]  px-2 py-2 text-xs font-medium text-white w-5 h-5 inset-ring inset-ring-gray-400/20">
                {wishlistItems.length}
              </span>
            </Link>
          </div>
          <div className="mini-cart hover:text-[#dcb14a] relative p-2">
            <button
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-shopping-bag-icon lucide-shopping-bag"
              >
                <path d="M16 10a4 4 0 0 1-8 0" />
                <path d="M3.103 6.034h17.794" />
                <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
              </svg>
              <span className="max-sm:right-0 hover:text-black inline-flex absolute right-0 top-5 items-center rounded-full  bg-[#dcb14a]  px-2 py-2 text-xs font-medium text-white w-5 h-5 inset-ring inset-ring-gray-400/20">
                {cartItems.length}
              </span>
            </button>
          </div>
          <div className="menu hover:text-[#dcb14a] p-2">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-text-align-justify-icon lucide-text-align-justify"
                >
                  <path d="M3 5h18" />
                  <path d="M3 12h18" />
                  <path d="M3 19h18" />
                </svg>
              </button>
          </div>
        </div>
      </div>
      <CartPage
        isOpen={isCartOpen}
        onClick={(e) => {
          setIsCartOpen(false);
          console.log(e);
        }}
      />
      <Menu
        isOpen={isMenuOpen}
        onClick={(e) => {
          setIsMenuOpen(false);
          console.log(e);
        }}
      />
    </header>
  );
}
