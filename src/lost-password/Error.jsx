import Header from "../Header";
import Footer from "../Footer";

function Error() {
  return (
    <>
      <Header />
      <div className="error-404 border-b border-[#ededed] py-[180px] max-sm:px-5 md:px-5">
        <div className="container mx-auto">
          <div className="content flex flex-col items-center">
            <img src="confused-emoji.png" alt="Error Image" />
            <h1 className="mb-[10px] text-[60px] font-semibold">
              ohh! page not found
            </h1>
            <p className="text-[18px] leading-[31px] mb-[45px]">
              It seems we can't find what you're looking for. Perhaps searching
              can help or go back to
              <a
                href="/"
                className="border-b ml-[5px] text-[#deb757] font-semibold"
              >
                Homepage
              </a>
            </p>
            <form>
              <div className="input-field relative w-[400px]">
                <input
                  type="search"
                  name="search"
                  placeholder="Search..."
                  className="bg-transparent border border-[rgba(0,0,0,.25)] outline-none w-full p-[13px_65px_13px_15px] focus-visible:border-[#deb757]"
                />
                <button type="submit" className="absolute top-1/3 right-[20px]">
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
            </form>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  );
}
export default Error;
