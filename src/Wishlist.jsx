import Header from "./Header";
import Footer from "./Footer";
import "./index.css";
import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist, clearWishlist } from "./redux/wishlistSlice";

function Wishlist() {
  const dispatch = useDispatch();

  const wishlistItems = useSelector((state) => state.wishlist.items);
  return (
    <>
      <Header />
      <div className="breadcrumb pt-40 pb-20  bg-[#f4f5f7]">
        <div className="container mx-auto md:px-5">
          <div className="2xl:flex 2xl:items-center 2xl:justify-between 2xl:mx-36  max-sm:flex max-sm:flex-col max-sm:items-center md:flex md:justify-between md:items-center">
            <div>
              <h1 className="text-[36px] font-semibold max-sm:mb-[15px]">
                Wishlist
              </h1>
            </div>
            <div>
              <ul className="flex text-sm font-semibold">
                <a href="/">
                  <li>HOME</li>
                </a>
                <li className="px-2">/</li>
                <li className="text-[#777777]">WISHLIST</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="wishlist border-b border-[#ededed] lg:pt-[80px] md:py-[60px] py-[30px] lg:pb-[100px] md:pb-[80px] pb-[50px]">
        <div className="container mx-auto">
          {wishlistItems.length === 0 && (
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
                  class="lucide lucide-heart-icon lucide-heart"
                >
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </span>
              <p className="text-[20px]">No items found in wishlist.</p>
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
          {wishlistItems.length > 0 && (
          <div className="wishlist-card overflow-x-auto mx-38">
            <table className="wishlist-table bg-[#f4f5f7] text-sm w-full text-left">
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
                    Unit Price
                  </th>
                  <th
                    scope="col"
                    className="font-medium sr-only-custom py-3 first:pl-[100px]"
                  >
                    Buy Now
                  </th>
                  <th
                    scope="col"
                    className="font-medium sr-only-custom py-3 first:pl-[100px]"
                  >
                    Item Remove
                  </th>
                </tr>
              </thead>
              <tbody>
                {wishlistItems.map((item, index) => (
                  <tr
                    key={index}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700"
                  >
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
                      <a
                        href="#"
                        className="inline-flex items-center bg-black text-white h-[46px] sm:px-[42px] px-[12px] transition-all hover:bg-[#222222]"
                      >
                        Buy Now
                      </a>
                    </td>
                    <td className="py-[30px] text-right">
                      <button
                        onClick={() => dispatch(removeFromWishlist(item.name))}
                        type="button"
                      >
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          stroke-width="0"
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

            <div className="group-btn flex justify-end pt-[30px]">
              <div className="btn-wrap">
                <button
                  type="button"
                  className="cursor-pointer inline-flex items-center border border-black h-[46px] sm:px-[42px] px-[12px] transition-all hover:bg-[#222222] hover:text-white"
                   onClick={() => dispatch(clearWishlist())}
                >
                  Clear Wishlist
                </button>
              </div>
            </div>
          </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
export default Wishlist;