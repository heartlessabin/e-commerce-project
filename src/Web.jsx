import { useEffect } from "react";
import { useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Header from "./Header";


const images = ["/swiper1.jpg", "/swiper2.jpg", "/swiper3.jpg"];

function Web() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  ]);
  useEffect(() => {
    if (!emblaApi) return;

    const update = () => {
      const index = emblaApi.selectedScrollSnap();

      document.querySelectorAll(".embla__slide").forEach((el, i) => {
        el.classList.toggle("is-selected", i === index);
      });
    };

    update();
    emblaApi.on("select", update);
  }, [emblaApi]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  useEffect(() => {
    if (!emblaApi) return;

    const update = () => {
      const index = emblaApi.selectedScrollSnap();
      setSelectedIndex(index);
    };

    update();
    emblaApi.on("select", update);
  }, [emblaApi]);

 
  return (
    <>
      <Header />

      <div className="embla overflow-hidden relative" ref={emblaRef}>
        <div className="embla__container flex">
          {images.map((img, index) => (
            <div
              key={index}
              className="embla__slide flex-[0_0_100%] h-[800px]  items-center bg-cover bg-center"
              style={{ backgroundImage: `url(${img})` }}
            >
              <div className="container mx-auto pt-[15%] max-sm:pt-[30%]">
                <div className="hero-content 2xl:mx-34 max-sm:mx-5 md:mx-5">
                  <span className="text-base font-semibold text-yellow-600">
                    CHAIR <br /> COLLECTION <br /> 2023
                  </span>

                  <h2 className="text-6xl font-medium my-4 max-sm:text-4xl">
                    Welcome To
                    <br />
                    Helendo Store
                  </h2>

                  <hr className="underline border-0 bg-yellow-600 w-18 rounded-sm h-1" />

                  <p className="text-base my-5">
                    Many desktop publishing packages and web page editors now
                    use
                    <br />
                    Lorem Ipsum as their default model text
                  </p>
                  <a
                    href="/products"
                    className="inline-flex items-center h-10 border text-white bg-black text-sm-1 px-5"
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
          ))}
        </div>
        <div className="button flex absolute bottom-5 right-[47%] max-sm:right-[30%]">
          <span className="mr-4">
            {[0, 1, 2].map((i) => (
              <button
                type="button "
                className={`w-3 h-3 rounded-full mx-2 cursor-pointer transition-all duration-300 ${
                  selectedIndex === i ? "bg-yellow-600 " : "bg-[#c3c4c6]"
                }`}
                onClick={() => emblaApi.scrollTo(i)}
              ></button>
            ))}
          </span>
        </div>
      </div>
    </>
  );
}
export default Web;
