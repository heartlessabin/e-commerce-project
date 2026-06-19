function Footer() {
  return (
    <>
      <footer>
        <div className="footer-top py-30 max-sm:py-10 md:py-20">
          <div className="container max-sm:mx-0 max-sm:px-4 md:mx-0 md:px-5 min-lg:mx-auto">
            <div className="footer-top-content 2xl:flex 2xl:justify-center max-sm:flex-col lg:flex lg:justify-between md:flex">
              <div className="address 2xl:pr-40 max-sm:pr-0 md:pr-3 ">
                <div className="footer-widget">
                  <h2 className="text-[18px] mb-4 font-semibold">Address</h2>
                  <ul>
                    <li className="flex items-center">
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
                        class="lucide lucide-map-pin-icon lucide-map-pin fill-black"
                      >
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle class="fill-white" cx="12" cy="10" r="3" />
                      </svg>
                      <span className="ml-3">Helendo, Chicago, USA 2023</span>
                    </li>
                    <li className="flex items-center">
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
                        class="lucide lucide-phone-icon lucide-phone fill-black"
                      >
                        <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                      </svg>
                      <a href="#">
                        <span className="ml-3 hover:text-yellow-600">
                          +846677028028
                        </span>
                      </a>
                    </li>
                  </ul>
                  <ul className="flex pt-7">
                    <li className="pr-[25px] hover:text-yellow-600">
                      <a href="#">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          stroke-width="0"
                          viewBox="0 0 320 512"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"></path>
                        </svg>
                      </a>
                    </li>
                    <li className="pr-[25px] hover:text-yellow-600">
                      <a href="#">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          stroke-width="0"
                          viewBox="0 0 512 512"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"></path>
                        </svg>
                      </a>
                    </li>
                    <li className="hover:text-yellow-600">
                      <a href="#">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          stroke-width="0"
                          viewBox="0 0 320 512"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M309.8 480.3c-13.6 14.5-50 31.7-97.4 31.7-120.8 0-147-88.8-147-140.6v-144H17.9c-5.5 0-10-4.5-10-10v-68c0-7.2 4.5-13.6 11.3-16 62-21.8 81.5-76 84.3-117.1.8-11 6.5-16.3 16.1-16.3h70.9c5.5 0 10 4.5 10 10v115.2h83c5.5 0 10 4.4 10 9.9v81.7c0 5.5-4.5 10-10 10h-83.4V360c0 34.2 23.7 53.6 68 35.8 4.8-1.9 9-3.2 12.7-2.2 3.5.9 5.8 3.4 7.4 7.9l22 64.3c1.8 5 3.3 10.6-.4 14.5z"></path>
                        </svg>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="help-information 2xl:pr-40 max-sm:pr-0 max-sm:pt-5 md:pr-5">
                <div className="footer-widget">
                  <h2 className="text-[18px] font-semibold mb-4">
                    Help & Information
                  </h2>
                  <ul>
                    <li className="hover:text-yellow-600 mb-1">
                      <a href="#">Help & Contact Us</a>
                    </li>
                    <li className="hover:text-yellow-600 mb-1">
                      <a href="#">Returns & Refunds</a>
                    </li>
                    <li className="hover:text-yellow-600 mb-1">
                      <a href="#">Online Stores</a>
                    </li>
                    <li className="hover:text-yellow-600 mb-1">
                      <a href="#">Terms & Conditions</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="about-us 2xl:pr-35 max-sm:pr-0 max-sm:pt-5 md:pr-7">
                <div className="footer-widget">
                  <h2 className="text-[18px] font-semibold mb-4">About Us</h2>
                  <ul>
                    <li className="hover:text-yellow-600 mb-1">
                      <a href="#">About Us</a>
                    </li>
                    <li className="hover:text-yellow-600 mb-1">
                      <a href="#">What We Do</a>
                    </li>
                    <li className="hover:text-yellow-600 mb-1">
                      <a href="#">FAQ Page</a>
                    </li>
                    <li className="hover:text-yellow-600 mb-1">
                      <a href="#">Contact Us</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="news-letter max-sm:pr-0 max-sm:pt-0 md:w-[180px] lg:w-[280px]">
                <div className="footer-widget">
                  <h2 className="text-[18px] font-semibold mb-4">Newsletter</h2>
                  <form className="newsletter-form">
                    <div className="relative 2xl:w-[280px] max-sm:w-[270px]">
                      <input
                        type="email"
                        name="email"
                        placeholder="Your email address"
                        className="h-[50px] w-full outline-none text-semibold border-b p-2 pr-8 text-sm-2"
                      />
                      <button className="absolute right-2 top-3">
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
                          class="lucide lucide-arrow-right-icon lucide-arrow-right pl-1 cursor-pointer"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </form>
                  <ul className="flex pt-10">
                    <li className="hover:text-yellow-600 2xl:pr-2 max-sm:pr-3 md:pr-0 lg:pr-2 font-semibold">
                      <a href="#">Term & Condition</a>
                    </li>
                    <li className="hover:text-yellow-600 2xl:pr-2 max-sm:pr-3 md:pr-0 lg:pr-2 font-semibold">
                      <a href="#">Privacy Policy</a>
                    </li>
                    <li className="hover:text-yellow-600 font-semibold">
                      <a href="#">Map</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom aligns-center">
          <div className="fixed bottom-[60px] right-[35px] z-[5]"> 
            <button
              type="button" className="rounded-full bg-[#dcb14a] p-5 cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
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
                class="lucide lucide-arrow-up-icon lucide-arrow-up text-white"
              >
                <path d="m5 12 7-7 7 7" />
                <path d="M12 19V5" />
              </svg>
            </button>
          </div>
          <div className="container 2xl:mx-auto max-sm:mx-0 max-sm:px-4 md:px-4 lg:mx-auto">
            <div className="footer-content 2xl:flex 2xl:justify-center md:flex md:justify-center max-sm:flex-col max-sm:justify-center max-sm:flex">
              <div>
                <ul className="flex justify-center items-center max-sm:pb-5">
                  <li className="hover:text-yellow-600 pr-3">
                    <a href="#">Term & Condition</a>
                  </li>
                  <li className="hover:text-yellow-600 pr-3">
                    <a href="#">Privacy Policy</a>
                  </li>
                  <li className="hover:text-yellow-600">
                    <a href="#">Map</a>
                  </li>
                </ul>
              </div>
              <div className="footer-logo 2xl:mx-60 max-sm:mx-auto md:mx-auto">
                <a href="#">
                  <img src="/dark-logo.png"></img>
                </a>
              </div>
              <div className="social-content max-sm:pt-5 ">
                <div className="social-links flex justify-center items-center">
                  <h2 className="font-semibold pr-16 md:pr-10">
                    Follow Us On Social
                  </h2>
                  <ul className="flex">
                    <li className="pr-3 hover:text-yellow-600">
                      <a href="#">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          stroke-width="0"
                          viewBox="0 0 320 512"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"></path>
                        </svg>
                      </a>
                    </li>
                    <li className="pr-3 hover:text-yellow-600">
                      <a href="#">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          stroke-width="0"
                          viewBox="0 0 512 512"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"></path>
                        </svg>
                      </a>
                    </li>
                    <li className="hover:text-yellow-600">
                      <a href="#">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          stroke-width="0"
                          viewBox="0 0 320 512"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M309.8 480.3c-13.6 14.5-50 31.7-97.4 31.7-120.8 0-147-88.8-147-140.6v-144H17.9c-5.5 0-10-4.5-10-10v-68c0-7.2 4.5-13.6 11.3-16 62-21.8 81.5-76 84.3-117.1.8-11 6.5-16.3 16.1-16.3h70.9c5.5 0 10 4.5 10 10v115.2h83c5.5 0 10 4.4 10 9.9v81.7c0 5.5-4.5 10-10 10h-83.4V360c0 34.2 23.7 53.6 68 35.8 4.8-1.9 9-3.2 12.7-2.2 3.5.9 5.8 3.4 7.4 7.9l22 64.3c1.8 5 3.3 10.6-.4 14.5z"></path>
                        </svg>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-copyright pb-10 pt-10">
          <div className="container mx-auto">
            <div className="footer-content">
              <span className="flex justify-center items-center font-semibold">
                © 2026 Helendo.
                <a href="#" className="pl-1">
                  All Rights Reserved.
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
export default Footer;
