import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToWishlist } from "./redux/wishlistSlice";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} from "./redux/cartSlice";

function SellingCard({ isOpen = false, onClick, product }) {
  useEffect(() => {
    console.log(isOpen);
  }, [isOpen]);

  const dispatch = useDispatch();

  const [quantity, setQuantity] = useState(1);
  return (
    <>
      <div className="fixed flex top-0 left-0 w-full h-[calc(100%+90px)] overflow-y-auto z-50">
        <div className="relative bg-white xl:w-[1170px] w-[calc(100%-60px)] m-auto before:bg-black before:fixed before:opacity-50 before:pointer-events-none before:w-full before:h-full before:top-0 before:left-0 before:z-[-1]">
          <div className="quick-view-top absolute top-[20px] right-[20px] z-[1]">
            <button className="cursor-pointer" onClick={() => onClick(false)}>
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
                class="lucide lucide-x-icon lucide-x"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          <div className="quick-view-body w-full md:h-full h-[700px] overflow-y-auto">
            <div className="grid md:grid-cols-2 grid-cols-1">
              <div className="product-img md:h-full relative">
                {!product?.inStock && (
                  <span className="absolute top-3 right-3 bg-black text-white px-5 py-1 font-semibold z-10">
                    Out of Stock
                  </span>
                )}

                <a className="block relative md:h-full" href="#">
                  <img src={product?.image} className="w-full h-full" />
                </a>
              </div>
              <div className="product-content py-[40px] px-[30px]">
                <h2 className="text-[24px] mb-[15px]">{product?.name}</h2>
                <span className="product-price text-[30px] leading-[42px] text-[#999999] block mb-[25px]">
                  {product?.price}
                </span>
                <h3 className="stock font-semibold text-[14px] mb-[20px]">
                  Available:
                  <span
                    className={`ml-[5px] ${
                      product?.inStock ? "text-[#3bc604]" : "text-[#3bc604]"
                    }`}
                  >
                    {product?.inStock ? "in-stock" : "Out-of-Stock"}
                  </span>
                  {product?.sale && (
                    <span className="absolute top-3 left-3 bg-[#f14705] text-white w-[45px] h-[45px] rounded-full flex items-center justify-center font-semibold z-10">
                      Sale
                    </span>
                  )}
                  {product?.discount && (
                    <span className="absolute top-18 left-3 bg-[#98d8ca] text-white w-[45px] h-[45px] rounded-full flex items-center justify-center font-semibold z-10">
                      {product.discount}
                    </span>
                  )}
                </h3>
                <p>
                  At vero accusamus et iusto odio dignissimos blanditiis
                  praesentiums dolores molest.
                </p>
                <div className="group-btn flex py-[30px]">
                  <div className="relative inline-flex border border-[#dddddd] mr-[15px]">
                    <div className="flex justify-center w-[120px]">
                      <button
                        type="button"
                        className="cursor-pointer text-center absolute w-[24px] leading-[23px] dec top-1/2 -translate-y-1/2 left-[4px]"
                        onClick={() => {
                          if (quantity > 1) {
                            setQuantity(quantity - 1);
                          }
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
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
                        className="qty-input outline-none text-center w-[100px] px-[15px] h-[46px] leading-[40px]"
                        type="text"
                        name="qty-button"
                        value={quantity}
                        readOnly
                      />
                      <button
                        type="button"
                        className="cursor-pointer text-center absolute w-[24px] leading-[23px] inc top-1/2 -translate-y-1/2 right-[4px]"
                        onClick={() => {
                          setQuantity(quantity + 1);
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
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
                  <div className="max-sm:flex">
                    <button
                      disabled={!product?.inStock}
                      onClick={() => {
                        if (!product?.inStock) return;

                        dispatch(
                          addToCart({
                            ...product,
                            quantity,
                          }),
                        );
                      }}
                      className={`px-[42px] h-[46px] leading-[44px] mr-[15px] text-white ${
                        product?.inStock
                          ? "bg-black cursor-pointer"
                          : "bg-black cursor-not-allowed"
                      }`}
                    >
                      Add to cart
                    </button>
                    <button className="border border-[#dddddd] text-[20px] w-[46px] h-[46px] leading-[46px] inline-flex justify-center items-center transition-all hover:text-primary"
                    onClick={() => dispatch(addToWishlist(product))}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="1em"
                        height="1em"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="lucide lucide-heart-icon lucide-heart cursor-pointer hover:text-yellow-600 max-sm:w-[22px]"
                      >
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="sku-wrap font-medium">
                  <span>SKU:</span>
                  <span className="text-[#666666] ml-[5px]">500</span>
                </div>
                <div className="category-wrap flex max-xs:flex-wrap">
                  <span className="text-black font-medium">Categories:</span>
                  <a href="#">
                    <button
                      type="button"
                      className="cursor-pointer transition-all hover:text-[#dcb14a] capitalize text-[#666666] font-medium  ml-[10px]"
                    >
                      accessory
                    </button>
                  </a>
                  <a href="#">
                    <button
                      type="button"
                      className="cursor-pointer transition-all hover:text-[#dcb14a] capitalize text-[#666666] font-medium  ml-[10px]"
                    >
                      decoration
                    </button>
                  </a>
                  <a href="#">
                    <button
                      type="button"
                      className="cursor-pointer transition-all hover:text-[#dcb14a] capitalize text-[#666666] font-medium  ml-[10px]"
                    >
                      furniture
                    </button>
                  </a>
                </div>
                <div className="tag-wrap flex max-xs:flex-wrap">
                  <span className="text-black font-medium">Tags:</span>
                  <a href="#">
                    <button
                      type="button"
                      className="cursor-pointer transition-all hover:text-[#dcb14a] capitalize text-[#666666] font-medium  ml-[10px]"
                    >
                      accessories
                    </button>
                  </a>
                  <a href="#">
                    <button
                      type="button"
                      className="cursor-pointer transition-all hover:text-[#dcb14a] capitalize text-[#666666] font-medium  ml-[10px]"
                    >
                      chair
                    </button>
                  </a>
                  <a href="#">
                    <button
                      type="button"
                      className="cursor-pointer transition-all hover:text-[#dcb14a] capitalize text-[#666666] font-medium  ml-[10px]"
                    >
                      glass
                    </button>
                  </a>
                  <a href="#">
                    <button
                      type="button"
                      className="cursor-pointer transition-all hover:text-[#dcb14a] capitalize text-[#666666] font-medium  ml-[10px]"
                    >
                      deco
                    </button>
                  </a>
                  <a href="#">
                    <button
                      type="button"
                      className="cursor-pointer transition-all hover:text-[#dcb14a] capitalize text-[#666666] font-medium  ml-[10px]"
                    >
                      table
                    </button>
                  </a>
                </div>
                <div className="social-wrap flex pt-[65px]">
                  <span className="text-black font-medium">
                    Share this items:
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default SellingCard;
