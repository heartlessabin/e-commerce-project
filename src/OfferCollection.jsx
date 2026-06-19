function OfferCollection() {
  return (
    <>
      <section id="offer-collection" className="pb-23 ">
        <div className="big-offer-collection bg-[url(/countdown.jpg)] h-[635px] bg-cover bg-center max-sm:pt-25 md:pt-30">
          <div className="container mx-auto">
           <div className=" pt-50 max-sm:mx-0 max-sm:pt-0 max-sm:p-7 md:mx-0 md:pt-0 md:p-5 2xl:mx-32 ">
            <h2 className="text-4xl pb-3 max-sm:text-3xl">
              Deco Collection <span className="text-red-500">50% OFF</span>
            </h2>
            <hr className="underline border-0 bg-yellow-500 w-20 rounded-sm h-1"></hr>
            <p className="my-7">
              The standard chunk of Lorem Ipsum used since the 1500s is
              reproduced for those. Sections
              <br /> 1.10.32 and 1.10.33 from “de Finibus Bonorum et Malorum  
            </p>
            <div className="clock flex text-center">
              <div className="mr-8">
                <h4 className="text-5xl max-sm:text-2xl">
                  0<span> :</span>
                </h4>
                <p className="font-medium">DAYS</p>
              </div>
              <div className="mr-8">
                <h4 className="text-5xl max-sm:text-2xl">
                  0<span> :</span>
                </h4>
                <p className="font-medium">HOURS</p>
              </div>
              <div className="mr-8">
                <h4 className="text-5xl max-sm:text-2xl">
                  0<span> :</span>
                </h4>
                <p className="font-medium">MINTS</p>
              </div>
              <div>
                <h4 className="text-5xl max-sm:text-2xl">0</h4>
                <p className="font-medium">SECS</p>
              </div>
            </div>
            <div className="shop">
              <a
                href="#"
                className="inline-flex items-center border h-10 text-sm-1 pl-9 pr-9 font-semibold mt-13 text-white bg-black"
              >
                Shop Now
                <svg 
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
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
              </a>
            </div>
            </div>
          </div>         
        </div>
      </section>
    </>
  );
}
export default OfferCollection;
