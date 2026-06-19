function OurBlog() {
  const ourBlogDetails = [
    {
      image: "/blog1.jpg",
      name: "Unique products that will impress your home in 2023.",
      date: "November 27, 2023",
    },
    {
      image: "/blog2.jpg",
      name: "Navy Blue & White Striped Area Rugs",
      date: "November 25, 2023",
    },
    {
      image: "/blog3.jpg",
      name: "Helendo White Coated Staircase Floating",
      date: "November 28, 2023",
    },
  ];

  return (
    <>
      <div className="latest-blog 2xl:pb-23 flex justify-center">
        <div className="container flex flex-col items-center">
          <div className="section-title 2xl:mb-8 text-center max-sm:mb-8 md:pb-5 lg:pb-8">
            <h2 className="text-4xl pb-3 max-sm:text-3xl font-semibold ">
              Our Blog
            </h2>
            <hr className="underline border-0 bg-yellow-500 w-20 rounded-sm h-1 mx-auto"></hr>
          </div>
          <div className="blog-item  flex max-sm:flex-col max-sm:p-5 md:flex-wrap lg:flex-nowrap">
            {ourBlogDetails.map((details) => {
              return (
                <div className="blog-item-content group 2xl:pr-11 max-sm:pr-0 max-sm:pb-7 md:pr-0 md:px-5 md:py-5 max-lg:px-0 xl:pr-8 lg:py-0 ">
                  <div className="blog-img relative">
                    <a href="/blog">
                      <img
                        src={details.image}
                        className="md:w-85.5 lg:w-75.5 xl:w-95 2xl:w-full"
                      ></img>
                    </a>
                    <span className="read flex absolute items-center font-semibold bg-white right-0 bottom-0 px-2 py-2 cursor-pointer opacity-0 group-hover:opacity-100 transition duration-500">
                      Read more
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="lucide lucide-plus-icon lucide-plus ml-[5px] text-gray-400"
                      >
                        <path d="M5 12h14" />
                        <path d="M12 5v14" />
                      </svg>
                    </span>
                  </div>
                  <div className="blog-content">
                    <a href="#">
                      <h2 className="py-4 text-xl font-semibold 2xl:w-90 max-sm:w-full lg:w-80 md:w-90">
                        {details.name}
                      </h2>
                      <hr className="underline w-16 h-[2px] bg-[#cacaca] group-hover:bg-amber-600 border-0"></hr>
                    </a>
                    <div className="blog-meta">
                      <p className="pt-2 text-sm font-semibold">
                        {details.date}
                        <span className="text-[#cacaca]"> / </span>
                        <a href="#" className="hover:text-amber-600">
                          Admin
                        </a>
                        <span className="text-gray-400"> / in </span>
                        <a href="#" className="hover:text-amber-600">
                          deco
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
export default OurBlog;
