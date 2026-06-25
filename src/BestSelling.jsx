import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useDispatch } from "react-redux";
import { addToWishlist } from "./redux/wishlistSlice";
import { addToCart } from "./redux/cartSlice";
import SellingCard from "./SellingCard";

function BestSelling() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
  });
  const dispatch = useDispatch();
  const bestSellingDetails = [
    {
      id: 101,
      image: "/Animi-Dolor-Pariatur.jpg",
      name: "Animi Dolor Pariatur",
      price: "$10.00",
      inStock: true,
    },
    {
      id: 102,
      image: "/Art-Deco-Home.jpg",
      name: "Art Deco Home",
      price: "$30.00",
      inStock: true,
    },
    {
      id: 103,
      image: "/Artificial-Potted-Plant.jpg",
      name: "Artificial Potted Plant",
      price: "$40.00",
       inStock: false,
    },
    {
      id: 104,
      image: "/Dark-Green-Jug.jpg",
      name: "Dark Green Jug",
      price: "$19.00 - $17.10",
      inStock: true,
      sale: true,
      discount: "-10%",
    },
    {
      id: 105,
      image: "/Drinking-Glasses.jpg",
      name: "Drinking Glasses",
      price: "$21.00",
      inStock: true,
    },
  ];

  const [isSellingCardOpen, setIsSellingCardOpen] = useState(false); 
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <>
      <section
        id="best-selling"
        className="pt-30 pb-30 max-sm:pt-12.5 max-sm:pb-10 md:pt-20 md:pb-20 max-sm:px-1"
      >
        <div className="container text-center mx-auto max-sm:px-5">
          <div className="section-title lg:text-4xl text-xl mb-10 pb-5">
            <h2 className="pb-4 font-semibold max-sm:text-4xl md:text-3xl">
              Best Selling
            </h2>
            <hr className="underline border-0 bg-yellow-500 w-17 rounded-sm h-1 mx-auto"></hr>
          </div>
          <div className="flex relative items-center">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              className="absolute 2xl:left-20 z-10 p-3 cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-chevron-left-icon lucide-chevron-left text-[#cecece]"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <div className="embla overflow-hidden 2xl:mx-32" ref={emblaRef}>
              <div className="embla__container flex md:mx-2">
                {bestSellingDetails.map((details, index) => {
                  return (
                    <div
                      className="embla__slide 2xl:flex-[0_0_26%] md:flex-[0_0_50%] max-sm:min-w-[100%] lg:flex-[0_0_33.5%] xl:flex-[0_0_25%] pr-3 pl-3 relative group"
                      key={index}
                    >
                      <a href="#">
                        <img
                          className="w-full h-auto  transition duration-300 ease-out group-hover:black group-hover:brightness-90"
                          src={details.image}
                        />
                      </a>
                      {details.name === "Artificial Potted Plant" && (
                        <span className="absolute top-3 right-6 bg-black text-white text-2sm px-5 py-1 cursor-pointer font-semibold">
                          Out of Stock
                        </span>
                      )}
                      {details.name === "Dark Green Jug" && (
                        <span className=" absolute top-3 left-6 text-sm bg-[#f14705] text-white w-[45px] h-[45px] pt-3 font-semibold rounded-full cursor-pointer">
                          Sale
                        </span>
                      )}
                      {details.name === "Dark Green Jug" && (
                        <span className="absolute top-18 left-6 text-sm bg-[#98d8ca] text-white w-[45px] h-[45px] pt-3 font-semibold rounded-full cursor-pointer">
                          -10%
                        </span>
                      )}
                      <div
                        className="stock absolute flex items-center top-35 pl-15 opacity-0 translate-y-10 group-hover:opacity-100 group-hover:translate-y-0
                    transition-all duration-500 ease-out "
                      >
                        <button
                          type="button"
                          className="bg-white rounded-full p-2 mr-4"
                          onClick={() => {
                            setSelectedProduct(details);
                            setIsSellingCardOpen(true);
                          }}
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
                            class="lucide lucide-plus-icon lucide-plus cursor-pointer hover:text-yellow-600"
                          >
                            <path d="M5 12h14" />
                            <path d="M12 5v14" />
                          </svg>
                        </button>
                        {details.name !== "Dark Green Jug" && (
                          <button
                            type="button"
                            onClick={() => {
                              if (details.name === "Artificial Potted Plant")
                                return;
                              dispatch(addToCart(details));
                            }}
                            disabled={
                              details.name === "Artificial Potted Plant"
                            }
                            className={`bg-white rounded-full p-2 mr-4 ${
                              details.name === "Artificial Potted Plant"
                                ? "cursor-not-allowed opacity-50"
                                : "cursor-pointer hover:text-yellow-600"
                            }`}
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
                              className={`bg-white rounded-full    ${
                                details.name === "Artificial Potted Plant"
                                  ? "cursor-not-allowed opacity-50"
                                  : "cursor-pointer hover:text-yellow-600"
                              }`}
                              disabled={
                                details.name === "Artificial Potted Plant"
                              }
                            >
                              <path d="M16 10a4 4 0 0 1-8 0" />
                              <path d="M3.103 6.034h17.794" />
                              <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
                            </svg>
                          </button>
                        )}

                        {details.name === "Dark Green Jug" && (
                          <button
                            type="button"
                            className="bg-white rounded-full p-2 mr-4"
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
                              class="lucide lucide-tag-icon lucide-tag cursor-pointer hover:text-yellow-600"
                            >
                              <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
                              <circle
                                cx="7.5"
                                cy="7.5"
                                r=".5"
                                fill="currentColor"
                              />
                            </svg>
                          </button>
                        )}
                        <button
                          type="button"
                          className="bg-white rounded-full p-2"
                          onClick={() => dispatch(addToWishlist(details))}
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
                            class="lucide lucide-heart-icon lucide-heart cursor-pointer hover:text-yellow-600"
                          >
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                      </div>

                      <h3 className="text-black font-semibold pb-3 pt-4 hover:text-yellow-600 cursor-pointer">
                        {details.name}
                      </h3>

                      <span className="text-lg text-gray-500">
                        {details.price}
                      </span>
                    </div>
                  );
                })}
              </div>
              <button
                onClick={() => emblaApi?.scrollNext()}
                className="absolute 2xl:right-20 2xl:top-45 max-sm:right-0 max-sm:top-34 z-10 p-3 md:right-0 md:top-48 lg:top-42 cursor-pointer "
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-chevron-right-icon lucide-chevron-right text-[#cecece]"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
      {isSellingCardOpen && (
       <SellingCard
  isOpen={isSellingCardOpen}
  product={selectedProduct}
  onClick={() => setIsSellingCardOpen(false)}
/>
      )}
    </>
  );
}
export default BestSelling;
