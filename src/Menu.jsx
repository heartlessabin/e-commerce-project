import { useEffect, useState } from "react";

function Menu({ isOpen = false, onClick }) {
  useEffect(() => {
    console.log(isOpen);
  }, [isOpen]);

  const [openMenu, setOpenMenu] = useState(null);
  const toggleMenu = (menuName) => {
    setOpenMenu((prev) => (prev === menuName ? null : menuName));
  };

  const menus = [
    {
      title: "Home",
      submenu: [
        "Home V1 - Default",
        "Home V2 - Boxed",
        "Home V3 - Carousel",
        "Home V4 - Categories",
        "Home V5 - Collection",
      ],
    },
    {
      title: "Product",
      submenu: ["Product Pages", "Product Related"],
    },
    {
      title: "Pages",
      submenu: ["About", "Contact", "FAQ Page", "Coming Soon"],
    },
    {
      title: "Blog",
      submenu: ["Blog Default", "Blog List", "Blog Masonry", "Blog Sidebar"],
    },
  ];

  return (
    <>
      <div
        className={
          `menu-inner p-[40px] w-[410px] absolute bg-white h-screen transition-all duration-300 fixed overflow-y-auto top-0 z-50 max-sm:w-full ` +
          (isOpen ? "right-[0]" : "right-[-800px]")
        }
      >
        <div className="menu-top ml-[-8px]">
          <button onClick={() => onClick(false)}>
            <svg
              stroke="currentColor"
              fill="currentColor"
              stroke-width="0"
              viewBox="0 0 512 512"
              class="text-[#212121] text-[32px] cursor-pointer"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="32"
                d="M368 368L144 144m224 0L144 368"
              ></path>
            </svg>
          </button>
        </div>
        <div className="offcanvas-setting grid grid-cols-2 pt-[40px]">
          <div className="language-widget">
            <h3 className="text-[16px] mb-[15px] font-semibold">Language</h3>
            <ul>
              <li className="mb-[10px] text-olive-400 hover:text-[#dcb14a] cursor-pointer">
                English
              </li>
              <li className="mb-[10px] text-olive-400 hover:text-[#dcb14a] cursor-pointer">
                French
              </li>
              <li className="mb-[10px] text-olive-400 hover:text-[#dcb14a] cursor-pointer">
                Arabic
              </li>
            </ul>
          </div>
          <div className="currency-widget">
            <h3 className="text-[16px] mb-[15px]">Currency</h3>
            <ul>
              <li className="mb-[10px] text-olive-400 hover:text-[#dcb14a] cursor-pointer">
                USD-US Dollar
              </li>
              <li className="mb-[10px] text-olive-400 hover:text-[#dcb14a] cursor-pointer">
                Euro
              </li>
              <li className="mb-[10px] text-olive-400 hover:text-[#dcb14a] cursor-pointer">
                Pound
              </li>
            </ul>
          </div>
        </div>
        <ul className="menu-items pt-[75px]">
          {menus.map((menu, index) => (
            <li key={index} className="children mb-[15px]">
              <div
                onClick={() => toggleMenu(menu.title)}
                className="flex font-medium cursor-pointer justify-between items-center transition-all hover:text-[#666666] mb-[10px]"
              >
                <span>{menu.title}</span>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className={`transition-transform duration-300 ${
                    openMenu === menu.title ? "rotate-180" : ""
                  }`}
                >
                  <path d="M6 9l6 6 6-6z" />
                </svg>
              </div>

              {openMenu === menu.title && (
                <ul className="pl-[15px]">
                  {menu.submenu.map((sub, subIndex) => (
                    <li
                      key={subIndex}
                      className="mb-[10px] text-[15px] hover:text-gray-500 font-medium cursor-pointer"
                    >
                      {sub}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="contact-info pt-[60px]">
          <h3 className="text-[16px] font-semibold">Contact Us</h3>
          <p className="text-[#666666] pt-[20px] leading-[30px]">
            69 Halsey St, Ny 10002, New York, United States
            <br /> support.center@helendo.co <br /> (0091) 8547 632521
          </p>
          <div className="social-link pt-[55px] flex justify-between items-center">
            <h3 className="text-[16px] font-medium">Follow Us On Socials</h3>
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
    </>
  );
}
export default Menu;
