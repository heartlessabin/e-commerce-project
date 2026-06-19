import Header from "../Header";
import Footer from "../Footer";

function Blog() {

  return (
    <>
      <Header />
      <div className="blog-detail xl:py-[120px] lg:py-[100px] md:py-[80px] py-[50px]">
        <div className="container mx-auto">
          <div className="blog-detail-item 2xl:mx-37">
            <div className="blog-img">
              <img src="/blog-img-1.jpg" className="w-full" />
            </div>
            <div className="blog-detail-content pt-[25px] ">
              <h2 className="text-[24px] lm:text-[30px] font-semibold mb-[15px]">
                Unique products that will impress your home in 2023.
              </h2>
              <div className="inner-content lg:ml-[145px]">
                <div className="blog-meta text-[14px] mb-[15px]">
                  <p className="pt-2 text-sm font-medium">
                    November 27, 2023
                    <span className="text-[#cacaca]"> / </span>
                    <a href="#" className="hover:text-amber-600">
                      Admin
                    </a>
                    <span className="text-gray-400"> / in </span>
                    <span>deco</span>
                  </p>
                </div>
                <p className="lg:max-w-[810px] font-normal ">
                  Contrary to popular belief, Lorem Ipsum indignation and
                  dislike men who are so beguiled and demoralized by the charms
                  of pleasure of the moment, so blinded by desire, that they
                  cannot foresee the pain and trouble that are bound to ensue;
                  and equal blame belongs to those who fail in…
                </p>
                <blockquote className="relative pt-[4px] pl-[35px] my-[35px] ml-[35px]">
                  <span className="absolute top-0 left-0 transform">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="black"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      class="lucide lucide-quote-icon lucide-quote rotate-180"
                    >
                      <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                      <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                    </svg>
                  </span>
                  <p className="font-medium">
                    Dalena dolor sit amet, consectetur adipisicing elit, sed do
                    eiusmod tempor incididunt ut labore etyt dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi utino aliquip ex ea commodo consequat.
                  </p>
                </blockquote>
              </div>
              <div className="rich-text-item">
                <div className="rich-text-img grid grid-cols-2 gap-[30px]">
                  <div className="single-img">
                    <img className="w-full" src="rich-1.jpg" />
                  </div>
                  <div className="single-img">
                    <img className="w-full" src="rich-2.jpg" />
                  </div>
                </div>
              </div>
            </div>
            <div className="page-navigation pt-[60px]">
              <div className="page-navigation-inner border-t border-b border-[#cacaca] py-[40px]">
               <div className="flex flex-col sm:flex-row justify-between items-center gap-6 text-[18px] z-[1]">
                  <div className="page-navigation-holder-left flex">
                    <a href="#" className="prev flex justify-start pointer-events-none opacity-60">
                      <span className="icon flex items-center justify-center bg-[#f4f5f7] min-w-[30px] h-[70px] mr-[40px] transition-all hover:bg-[#dcb14a] hover:text-white">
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
                          class="lucide lucide-chevron-left-icon lucide-chevron-left"
                        >
                          <path d="m15 18-6-6 6-6" />
                        </svg>
                      </span>
                    </a>
                    <div className="page-navigation-item flex items-center">
                      <div className="page-navigation-info">
                        <h2 className="text-[16px] font-normal max-w-[320px] text-[#666666] mb-[15px]"></h2>
                        <a className="prev text-[16px] font-normal pointer-events-none opacity-60">
                          Previous
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="page-navigation-holder-right flex justify-end max-sm:border-t max-sm:pt-[30px] max-sm:mt-[30px]">
                    <div className="page-navigation-item flex items-center">
                      <div className="page-navigation-info">
                        <h2 className="text-[16px] font-normal max-w-[320px] text-[#666666] mb-[15px]">
                          Navy Blue & White Striped Area Rugs
                        </h2>
                        <a className="prev text-[16px] font-normal text-[#666666]">
                          Next
                        </a>
                        
                      </div>
                      <a href="#" className="prev flex justify-end text-[#666666]">
                      <span className="icon flex items-center justify-center bg-[#f4f5f7] min-w-[30px] h-[70px] ml-[40px] transition-all hover:bg-[#dcb14a] hover:text-white">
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
                            class="lucide lucide-chevron-right-icon lucide-chevron-right"
                          >
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </span>
                        </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
      
    </>
  );
}
export default Blog;
