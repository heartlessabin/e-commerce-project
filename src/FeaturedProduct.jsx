import { Link } from "react-router-dom";

function FeaturedProduct(props) {
  const { details, index } = props;

  
  return (
    <>
      <section id="feature-content" className="pt-30 max-sm:pt-10">
        <div className="container mx-auto ">
          <div className="flex justify-center 2xl:mx-32 max-sm:flex-col max-sm:mx-0 max-sm:px-5 md:mx-5">
            <div className={index % 2 == 0 ? "w-full" : " order-2"}>
              <Link to={`/gallery/${details.id}`}>
                <img
                  src={details.image}
                  className="hover:scale-[1.05] duration-500 cursor-pointer"
                />
              </Link>
            </div>
            <div className="featured-product-content 2xl:pr-20 max-sm:mt-5 max-sm:pr-0 md:pr-0">
              <span className="font-medium text-sm text-olive-400">
                FEATURED PRODUCT
              </span>
              <Link to={`/gallery/${details.id}`}>
                <h1 className="text-4xl font-semibold mt-2 pb-2 hover:text-yellow-600 max-sm:text-3xl md:text-3xl">
                  {details.name}
                </h1>
              </Link>
              <hr className="underline border-0 bg-yellow-500 w-18 rounded-sm h-1"></hr>
              <p className="mt-7 pt-4 text-base/7">{details.description}</p>
              <Link to={`/gallery/${details.id}`}
                
                className="inline-flex items-center border h-10 text-sm-1 pl-9 pr-9 font-semibold mt-15 hover:text-white hover:bg-black"
              >
                {details.price}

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
                  class="lucide lucide-arrow-right-icon lucide-arrow-right pl-1"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default FeaturedProduct;
