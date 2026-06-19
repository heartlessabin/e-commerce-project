import Header from "../Header";
import Footer from "../Footer";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

function AnimiDolor() {
  const [qty, setQty] = useState(1);

  const [searchParams, setSearchParams] = useSearchParams();
  const productId = searchParams.get("productId");
  console.log(productId);

  const decrease = () => {
    setQty((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const increase = () => {
    setQty((prev) => prev + 1);
  };

  const [productList, setProductList] = useState(null);

  async function getProductList() {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${productId}`);

      const data = await res.json();
      setProductList(data);
    } catch (error) {
      console.log("Error fetching product:", error);
    }
  }

  useEffect(() => {
    if (productId) {
      getProductList();
    }
  }, [productId]);

  if (!productList) {
    return (
      <>
        <Header />
        <div className="p-10 text-center">Loading product...</div>
        <Footer />
      </>
    );
  }
  return (
    <>
      <Header />
      <div className="breadcrumb pt-40 pb-20  bg-[#f4f5f7]">
        <div className="container mx-auto md:px-5">
          <div className="2xl:flex 2xl:items-center 2xl:justify-between 2xl:mx-36  max-sm:flex max-sm:flex-col max-sm:items-center md:flex md:justify-between md:items-center">
            <div className="text-center md:text-left">
              <h1 className="text-[36px] font-semibold ">
                {productList.title}
              </h1>
            </div>
            <div>
              <ul className="flex text-sm font-semibold">
                <a href="/">
                  <li>HOME</li>
                </a>
                <li className="px-2">/</li>
                <li className="text-[#777777]">{productList.title}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="product-detail 2xl:py-[90px] max-sm:py-[50px] md:py-[90px] border-b border-[#ededed]">
        <div className="container mx-auto max-sm:px-5 md:px-5">
          <div className="grid grid-cols-12 lg:gap-x-[25px] max-md:gap-y-[25px] 2xl:mx-34">
            <div className="lg:col-span-6 col-span-12">
              <div className="product-detail-img relative ">
                <img
                  className="w-full"
                  src={productList.image}
                  alt="Product Image"
                  width="585"
                  height="585"
                />
              </div>
            </div>
            <div className="lg:col-span-6 col-span-12">
              <div className="product-detail-content">
                <h3 className="mb-[10px] font-medium text-[30px] md:pt-5">
                  {productList.title}
                </h3>
                <span className="product-price text-[30px] leading-[42px] text-[#999999] mb-[25px]">
                  {productList.price}
                </span>
                <p className="text-[14px] leading-[24px] lg:max-w-[450px]">
                  {productList.description}
                </p>
                <div className="group-btn flex py-[30px]">
                  <div className="relative inline-flex border border-[#dddddd] mr-[15px]">
                    <div className="flex justify-center w-[120px]">
                      <button
                        type="button"
                        onClick={decrease}
                        className="cursor-pointer text-center absolute w-[24px] leading-[23px] dec top-1/2 -translate-y-1/2 left-[4px]"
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
                        name="qtybutton"
                        value={qty}
                      />
                      <button
                        type="button"
                        onClick={increase}
                        className="cursor-pointer text-center absolute w-[24px] leading-[23px] inc top-1/2 -translate-y-1/2 right-[4px]"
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
                    <button className="bg-black text-white px-[42px] h-[46px] leading-[44px] cursor-pointer mr-[15px]">
                      Add to cart
                    </button>
                    <button className="border border-[#dddddd] text-[20px] w-[46px] h-[46px] leading-[46px] inline-flex justify-center items-center transition-all hover:text-primary">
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
                <div className="other-info">
                  <div className="sku-wrap font-medium">
                    <span>SKU:</span>
                    <span className="text-[#666666] ml-[5px]">
                      {productList.rating.count}
                    </span>
                  </div>
                  <div className="category-wrap font-medium">
                    <span>Categories:</span>
                    <span className="text-[#666666] ml-[5px]">
                      {productList.category}
                    </span>
                  </div>
                  <div className="category-wrap font-medium">
                    <span>Tags:</span>
                    <span className="text-[#666666] ml-[5px]">accessories</span>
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
      </div>
      <div className="product-detail-tab pt-[95px] ">
        <div className="container mx-auto max-sm:px-5 md:px-5">
          <ul className="product-detail-tab-menu flex max-sm:flex-wrap border-b border-[#dddddd] pb-[20px] 2xl:mx-34">
            <li className="description font-medium  relative flex text-[#deb757] cursor-pointer">
              <span>Description</span>
              <span className="px-[20px]">/</span>
            </li>
            <li className="description font-medium  relative flex  hover:text-[#deb757] cursor-pointer">
              <span>Additional information</span>
              <span className="px-[20px]">/</span>
            </li>
            <li className="description font-medium  relative flex hover:text-[#deb757] cursor-pointer">
              <span>Reviews</span>
            </li>
          </ul>
          <div className="product-detail-content 2xl:mx-34">
            <div className="tab-style-common description active">
              <div className="description-wrap border-b border-[#dddddd] py-[30px]">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-[30px] items-center">
                  <div className="col-span-7 md:col-span-7">
                    <div>
                      <h2 className="text-[24px] mb-[10px] font-semibold">
                        Description
                      </h2>
                      <p>
                        Nam libero tempore, cum soluta nobis est eligendi optio
                        cumque nihil impedit quo minus id quod maxime placeat
                        facere possimus, omnis voluptas assumenda est, omnis
                        dolor repellendus. Temporibus autem quibusdam et aut
                        officiis debitis aut rerum omnis voluptas assumenda.
                      </p>
                    </div>
                  </div>
                  <div className="col-span-5">
                    <img
                      className="w-full"
                      src={productList?.image}
                      alt="Product Image"
                    />
                  </div>
                </div>
              </div>
              <div className="description-wrap border-b border-[#dddddd] py-[30px]">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-[30px] items-center">
                  <div className="col-span-7">
                    <div>
                      <h2 className="text-[24px] mb-[10px] font-semibold">
                        Features
                      </h2>
                      <ul className="feature-list">
                        <li className="mb-[5px]">
                          <span className="flex items-center cursor-pointer hover:text-[#deb757]">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="mr-[10px]"
                            >
                              <polygon points="6 4 20 12 6 20" />
                            </svg>
                            Fully padded black panel, web hauded handle
                          </span>
                        </li>
                        <li className="mb-[5px]">
                          <span className="flex items-center cursor-pointer hover:text-[#deb757]">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="mr-[10px]"
                            >
                              <polygon points="6 4 20 12 6 20" />
                            </svg>
                            Internal padded sleeve fits 15"laptop
                          </span>
                        </li>
                        <li className="mb-[5px]">
                          <span className="flex items-center cursor-pointer hover:text-[#deb757]">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="mr-[10px]"
                            >
                              <polygon points="6 4 20 12 6 20" />
                            </svg>
                            Internal tricot lined tablet sleeve
                          </span>
                        </li>
                        <li className="mb-[5px]">
                          <span className="flex items-center cursor-pointer hover:text-[#deb757]">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="mr-[10px]"
                            >
                              <polygon points="6 4 20 12 6 20" />
                            </svg>
                            One large main compartment and zippered
                          </span>
                        </li>
                        <li className="mb-[5px]">
                          <span className="flex items-center cursor-pointer hover:text-[#deb757]">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="mr-[10px]"
                            >
                              <polygon points="6 4 20 12 6 20" />
                            </svg>
                            Premium cotton canvas fabric
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-span-5">
                    <img
                      className="w-full"
                      src={productList.image}
                      alt="Product Image"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
export default AnimiDolor;
