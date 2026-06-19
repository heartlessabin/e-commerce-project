import { useEffect, useState } from "react";

function Product() {
  const [currentPage, setCurrentPage] = useState(1);

  const [productList, setProductList] = useState([]);

  async function getProdutList() {
    let products = await fetch("https://fakestoreapi.com/products").then(
      (res) => res.json(),
    );
    setProductList(products);
  }

  useEffect(() => { 
    getProdutList();
  }, []);

  useEffect(() => {
    console.log(productList);
  }, [productList]);

 const productDetails = {
    1: [
      {
        id: 1,
        image: "/Animi-Dolor-Pariatur.jpg",
        name: "Animi Dolor Pariatur",
        price: "$ 10.00",
      },
      {
        id: 2,
        image: "/Art-Deco-Home.jpg",
        name: "Art Deco Home",
        price: "$ 30.00",
      },
      {
        id: 3,
        image: "/Artificial-Potted-Plant.jpg",
        name: "Artificial Potted Plant",
        price: "$ 40.00",
      },
      {
        id: 4,
        image: "/Dark-Green-Jug.jpg",
        name: "Dark Green Jug",
        price: "$ 19.00 - $ 17.10",
      },
      {
        id: 5,
        image: "/Drinking-Glasses.jpg",
        name: "Drinking Glasses",
        price: "$ 21.00",
      },
      {
        id: 6,
        image: "/helen-chair.jpg",
        name: "Helen Chair",
        price: "$ 92.00 - $ 69.50",
      },
      {
        id: 7,
        image: "/HQGB.jpg",
        name: "High Quality Glass Bottle",
        price: "$ 35.00 - $ 30.10",
      },
      {
        id: 8,
        image: "/LRBL.jpg",
        name: "Living Room & Bedroom Lights",
        price: "$ 45.00",
      },
      {
        id: 9,
        image: "/nancy-chair.jpg",
        name: "Nancy Chair",
        price: "$ 90.00",
      },
    ],

    2: [
      {
        id: 10,
        image: "/simple chair.jpg",
        name: "Simple Chair",
        price: "$ 40.00",
      },
      {
        id: 11,
        image: "/smooth disk.jpg",
        name: "Smooth Disk",
        price: "$ 46.00",
      },
      {
        id: 12,
        image: "/table black.jpg",
        name: "Table Black",
        price: "$ 67.00",
      },
      {
        id: 13,
        image: "/table wood pine.jpg",
        name: "Table Wood Pine",
        price: "$ 50.00",
      },
      {
        id: 14,
        image: "/tea pot with black tea.jpg",
        name: "Tea pot with black tea",
        price: "$ 25.00",
      },
      {
        id: 15,
        image: "/unique decoration.jpg",
        name: "Unique Decoration",
        price: "$ 15.00",
      },
      {
        id: 16,
        image: "/vase of flowers.jpg",
        name: "Vase Of Flowers",
        price: "$ 77.00",
      },
      { id: 17, image: "/wood eggs.jpg", name: "Wood Eggs", price: "$ 19.00" },
      {
        id: 18,
        image: "/wooden box.jpg",
        name: "Wooden Box",
        price: "$ 27.00",
      },
    ],

    3: [
      {
        id: 19,
        image: "/wooden cups.jpg",
        name: "Wooden Cups",
        price: "$ 29.00",
      },
    ],
  };
  const totalPages = Object.keys(productDetails).length;
 
  const goPrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const goNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const pageSize = 9;
  const totalItems = Object.values(productDetails).flat().length;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <>
      <div className="2xl:py-30 2xl:border max-sm:py-[50px] md:py-[80px] lg:py-[100px] border-[#ededed]">
        <div className="container mx-auto">
          <div className="grid grid-cols-12 lg:gap-x-[25px] max-md:gap-y-[45px] 2xl:mx-34">
            <div className="col-span-12 lg:col-span-3 order-2 sm:order-none md:order-2 lg:order-none ">
              <div className="product-sidebar max-sm:px-5 md:px-5">
                <div className="product-widget-categories border-b border-[#dddddd] mb-[25px] pb-[30px]">
                  <h2 className="font-semibold text-[18px]">Categories</h2>
                  <div className="flex flex-col items-start pt-[20px]">
                    <button
                      type="button"
                      className="cursor-pointer mb-3 hover:text-yellow-500"
                    >
                      Accessory
                    </button>
                    <button
                      type="button"
                      className="cursor-pointer mb-3 hover:text-yellow-500"
                    >
                      Decoration
                    </button>
                    <button
                      type="button"
                      className="cursor-pointer mb-3 hover:text-yellow-500"
                    >
                      Furniture
                    </button>
                  </div>
                </div>
                <div className="product-widget-availability border-b border-[#dddddd] mb-[25px] pb-[30px]">
                  <h2 className="font-semibold text-[18px]">Availability</h2>
                  <ul className="pt-[20px]">
                    <li className="mb-3">
                      <label
                        htmlFor="filter-availability-1"
                        className="hover:text-yellow-500 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          id="filter-availability-1"
                          className="mr-3"
                        />
                        In Stock (17)
                      </label>
                    </li>
                    <li>
                      <label
                        htmlFor="filter-availability-2"
                        className="hover:text-yellow-500 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          id="filter-availability-2"
                          className="mr-3"
                        />
                        Out of Stock (2)
                      </label>
                    </li>
                  </ul>
                </div>
                <div className="product-widget-size border-b border-[#dddddd] mb-[25px] pb-[30px]">
                  <h2 className="font-semibold text-[18px]">Size</h2>
                  <ul className="pt-[20px]">
                    <li className="mb-3">
                      <label
                        htmlFor="lg-size"
                        className="hover:text-yellow-500 cursor-pointer"
                      >
                        <input type="checkbox" id="lg-size" className="mr-3" />
                        Large (9)
                      </label>
                    </li>
                    <li className="mb-3">
                      <label
                        htmlFor="md-size"
                        className="hover:text-yellow-500 cursor-pointer"
                      >
                        <input type="checkbox" id="md-size" className="mr-3" />
                        Medium (7)
                      </label>
                    </li>
                    <li>
                      <label
                        htmlFor="sm-size"
                        className="hover:text-yellow-500 cursor-pointer"
                      >
                        <input type="checkbox" id="sm-size" className="mr-3" />
                        Small (3)
                      </label>
                    </li>
                  </ul>
                </div>
                <div className="product-widget-price border-b border-[#dddddd] mb-[25px] pb-[30px]">
                  <h2 className="font-semibold text-[18px]">Price</h2>
                  <form>
                    <div className="pt-[20px]">
                      <label
                        className="flex mb-[5px] cursor-pointer"
                        htmlFor="priceForm"
                      >
                        Form
                      </label>
                      <div className="flex items-center border border-[#dddddd] h-[45px] mb-3">
                        <span className="text-[#777777] pr-[5px] pl-[10px]">
                          $
                        </span>
                        <input
                          required
                          id="priceForm"
                          type="number"
                          className="w-full outline-none"
                          placeholder="0"
                          min="0"
                          max="90"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        className="flex mb-[5px] cursor-pointer"
                        htmlFor="priceTo"
                      >
                        To
                      </label>
                      <div className="flex items-center border border-[#dddddd] h-[45px]">
                        <span className="text-[#777777] pr-[5px] pl-[10px]">
                          $
                        </span>
                        <input
                          required
                          id="priceTo"
                          type="number"
                          className="w-full outline-none"
                          placeholder="90"
                          min="0"
                          max="90"
                        />
                      </div>
                    </div>
                    <div className="price-btn-wrap pt-5">
                      <button
                        type="submit"
                        className="flex items-center bg-black text-white h-[40px] px-[25px] py-[8px] cursor-pointer hover:bg-yellow-500"
                      >
                        Filter
                      </button>
                    </div>
                  </form>
                </div>
                <div className="product-widget-color border-b border-[#dddddd] mb-[25px] pb-[30px]">
                  <h2 className="font-semibold text-[18px] pt-[20px]">Color</h2>
                  <ul className="flex pt-[20px]">
                    <li className="mr-[20px] mb-[6px]">
                      <span className="w-[18px] h-[18px] rounded-full cursor-pointer inline-block bg-black opacity-80"></span>
                    </li>
                    <li className="mr-[20px] mb-[6px]">
                      <span className="w-[18px] h-[18px] rounded-full cursor-pointer inline-block bg-emerald-500 opacity-80"></span>
                    </li>
                    <li className="mr-[20px] mb-[6px]">
                      <span className="w-[18px] h-[18px] rounded-full cursor-pointer inline-block bg-zinc-500 opacity-80"></span>
                    </li>
                    <li className="mr-[20px] mb-[6px]">
                      <span className="w-[18px] h-[18px] rounded-full cursor-pointer inline-block bg-rose-500 opacity-80"></span>
                    </li>
                    <li className="mr-[20px] mb-[6px]">
                      <span className="w-[18px] h-[18px] rounded-full cursor-pointer inline-block bg-amber-500 opacity-80"></span>
                    </li>
                  </ul>
                </div>
                <div className="product-widget-tags mb-[25px] pb-[30px]">
                  <h2 className="font-semibold text-[18px] pt-5">Tags</h2>
                  <div className="flex flex-wrap pt-[20px]">
                    <button type="button" className="mr-[15px] ">
                      <span className="hover:text-yellow-500">
                        Accessories,
                      </span>
                    </button>
                    <button type="button" className="mr-[15px] ">
                      <span className="hover:text-yellow-500">Chair,</span>
                    </button>
                    <button type="button" className="mr-[15px] ">
                      <span className="hover:text-yellow-500">Glass,</span>
                    </button>
                    <button type="button" className="mr-[15px] ">
                      <span className="hover:text-yellow-500">Deco,</span>
                    </button>
                    <button type="button" className="mr-[15px]">
                      <span className="hover:text-yellow-500">Table</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-9">
              <div className="product-main col-span-12 lg:col-span-9 order-1 sm:order-none md:order-1 lg:order-none">
                <ul class="active-filter-list flex flex-wrap items-center pb-[20px] -mb-[10px]"></ul>
                <div className="product-toolbar pb-[25px] max-sm:flex max-sm:justify-center max-sm:items-center">
                  <div className="2xl:flex 2xl:items-center 2xl:justify-between md:flex md:justify-between md:px-5">
                    <div className="left-side 2xl:flex 2xl:items-center md:flex">
                      <p className="max-sm:mb-[10px]">
                        Showing {startItem}-{endItem} of {totalItems}
                        <span className="px-3">|</span>
                      </p>

                      <ul className="sort-item">
                        <li className="relative group">
                          <span className="flex items-center cursor-pointer">
                            Sort by:
                            <span className="pl-1">Default</span>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="26"
                              height="26"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="pl-2"
                            >
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </span>
                          <ul className="sort-subitems absolute bg-white border border-[#dddddd] w-[210px] p-[10px] opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all z-[9]">
                            <li>
                              <button className="text-[#777777] mb-3 hover:text-[#222] cursor-pointer">
                                Default sorting
                              </button>
                            </li>
                            <li>
                              <button className="text-[#777777] mb-3 hover:text-[#222] cursor-pointer">
                                Sort by popularity
                              </button>
                            </li>
                            <li>
                              <button className="text-[#777777] mb-3 hover:text-[#222] cursor-pointer">
                                Sort by latest
                              </button>
                            </li>
                            <li>
                              <button className="text-[#777777] mb-3 hover:text-[#222] cursor-pointer">
                                Price: low to high
                              </button>
                            </li>
                            <li>
                              <button className="text-[#777777] mb-3 hover:text-[#222] cursor-pointer">
                                Price: high to low
                              </button>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </div>
                    <div className="right-side flex items-center max-sm:pt-[25px] max-sm:pl-[35px] 2xl:mr-[25px]">
                      <ul className="flex items-center">
                        <li className="cursor-pointer pr-[17px] opacity-100 ">
                          <img src="/dot-3.png" />
                        </li>
                        <li className="cursor-pointer opacity-50 hover:opacity-100">
                          <img src="/dot-4.png" />
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="grid-content-03 tab-style-common active">
                  <div className="grid md:grid-cols-3 lm:grid-cols-2 grid-cols-1 gap-x-[25px] gap-y-[40px] max-sm:px-5 md:px-5">
                    {productList.map((details, index) => {
                      return (
                        <div
                          className="product-item relative group"
                          key={index}
                        >
                          <div className="product-img bg-[#dddddd]">
                            <a href={`/Animi?productId=${details.id}`}>
                              <img
                                className="2xl:w-[273px] 2xl:h-[280px] w-full cursor-pointer transition duration-300 ease-out group-hover:black group-hover:brightness-80 "
                                src={details.image}
                                alt="Product Image"
                                width="300"
                                height="300"
                              ></img>
                            </a>
                          </div>
                          <div className="product-content text-center">
                            {(details.name === "Artificial Potted Plant" ||
                              details.name === "Simple Chair") && (
                              <span className="absolute top-3 right-10 bg-black text-white text-2sm px-5 py-1 cursor-pointer font-semibold">
                                Out of Stock
                              </span>
                            )}
                            {(details.name === "Dark Green Jug" ||
                              details.name === "Helen Chair" ||
                              details.name === "High Quality Glass Bottle") && (
                              <span className=" absolute top-3 left-6 text-sm bg-[#f14705] text-white w-[45px] h-[45px] pt-3 font-semibold rounded-full cursor-pointer">
                                Sale
                              </span>
                            )}
                            {details.name === "Dark Green Jug" && (
                              <span className="absolute top-18 left-6 text-sm bg-[#98d8ca] text-white w-[45px] h-[45px] pt-3 font-semibold rounded-full cursor-pointer">
                                -10%
                              </span>
                            )}
                            {details.name === "Helen Chair" && (
                              <span className="absolute top-18 left-6 text-sm bg-[#98d8ca] text-white w-[45px] h-[45px] pt-3 font-semibold rounded-full cursor-pointer">
                                -25%
                              </span>
                            )}
                            {details.name === "High Quality Glass Bottle" && (
                              <span className="absolute top-18 left-6 text-sm bg-[#98d8ca] text-white w-[45px] h-[45px] pt-3 font-semibold rounded-full cursor-pointer">
                                -14%
                              </span>
                            )}

                            <h3 className="text-black font-medium pb-3 pt-4 hover:text-yellow-600 cursor-pointer">
                              {details.title}
                            </h3>
                            <span className="text-lg text-gray-500">
                              {details.price}
                            </span>
                          </div>

                          <div
                            className="stock absolute flex items-center top-27 pl-15 opacity-0 translate-y-10 group-hover:opacity-100 group-hover:translate-y-0
                            transition-all duration-500 ease-out "
                          >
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
                                class="lucide lucide-plus-icon lucide-plus cursor-pointer hover:text-yellow-600"
                              >
                                <path d="M5 12h14" />
                                <path d="M12 5v14" />
                              </svg>
                            </button>
                            {details.name !== "Dark Green Jug" &&
                              details.name !== "Helen Chair" &&
                              details.name !== "High Quality Glass Bottle" && (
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
                                    className={`bg-white rounded-full    ${
                                      details.name ===
                                        "Artificial Potted Plant" ||
                                      details.name === "Simple Chair"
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
                            {(details.name === "Dark Green Jug" ||
                              details.name === "Helen Chair" ||
                              details.name === "High Quality Glass Bottle") && (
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
                        </div>
                      );
                    })}
                  </div>
                </div>
                <ul className="pagination flex justify-center pt-[40px]">
                  <li className="px-[5px]">
                    <button
                      type="button"
                      onClick={goPrev}
                      className={`cursor-pointer bg-[#f5f5f5] text-[14px] px-[13px] h-[34px] ${
                        currentPage === 1 ? "hidden" : "block"
                      }`}
                    >
                      Prev
                    </button>
                  </li>
                  <li className="px-[5px]">
                    <span
                      onClick={() => setCurrentPage(1)}
                      className={`cursor-pointer flex items-center px-[13px] h-[34px] ${
                        currentPage === 1
                          ? "bg-[#dcb14a] text-white"
                          : "bg-[#f5f5f5]"
                      }`}
                    >
                      1
                    </span>
                  </li>
                  <li className="px-[5px]">
                    <span
                      onClick={() => setCurrentPage(2)}
                      className={`cursor-pointer flex items-center px-[13px] h-[34px] ${
                        currentPage === 2
                          ? "bg-[#dcb14a] text-white"
                          : "bg-[#f5f5f5]"
                      }`}
                    >
                      2
                    </span>
                  </li>
                  <li className="px-[5px]">
                    <span
                      onClick={() => setCurrentPage(3)}
                      className={`cursor-pointer flex items-center px-[13px] h-[34px] ${
                        currentPage === 3
                          ? "bg-[#dcb14a] text-white"
                          : "bg-[#f5f5f5]"
                      }`}
                    >
                      3
                    </span>
                  </li>
                  <li className="px-[5px]">
                    <button
                      type="button"
                      onClick={goNext}
                      className={`cursor-pointer bg-[#f5f5f5] text-[14px] px-[13px] h-[34px] ${
                        currentPage === totalPages ? "hidden" : "block"
                      }`}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Product;
