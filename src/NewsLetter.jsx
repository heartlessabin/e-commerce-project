function NewsLetter() {
  return (
    <div className="newsletter-area md:pt-10 lg:pt-20">
      <div className="container mx-auto max-sm:px-5 lg:px-5">
        <div className="newsletter-content 2xl:flex 2xl:justify-center lg:flex lg:justify-between  2xl:gap-[33%] max-sm:flex-col md:flex md:justify-center md:gap-50 ">
          <div className="section-title max-sm:mb-5 max-sm:pb-3">
            <h2 className="text-4xl md:text-[32px] font-semibold pb-3 max-sm:text-3xl">Our Newsletter</h2>
            <hr className="border-0 bg-yellow-500 w-20 rounded-sm h-1" />
          </div>
          <form className="newsletter-form flex  max-sm:flex-col max-sm:flex">
            <input
              type="email"
              name="email"
              placeholder="Your email address"
              className="h-[50px] 2xl:w-90 max-sm:w-auto md:w-auto outline-none bg-gray-200 p-2 text-sm lg:w-90"
            />
            <button className="h-[50px] max-sm:w-38 max-sm:h-[60px] max-sm:mt-10 bg-black text-white font-semibold px-6 cursor-pointer">
              Subscribe
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default NewsLetter;