import Header from "../Header";
import Product from "./Product";
import Footer from "../Footer";

function ProductList() {
  return (
    <>
      <Header />
      <div className="breadcrumb pt-40 pb-20  bg-[#f4f5f7]">
        <div className="container mx-auto md:px-5">
          <div className="2xl:flex 2xl:items-center 2xl:justify-between 2xl:mx-36  max-sm:flex max-sm:flex-col max-sm:items-center md:flex md:justify-between md:items-center">
            <div>
              <h1 className="text-[36px] font-semibold max-sm:mb-[15px]">Product</h1>
            </div>
            <div>
              <ul className="flex text-sm font-semibold">
                <a href="/">
                  <li>HOME</li>
                </a>
                <li className="px-2">/</li>
                <li className="text-[#777777]">PRODUCT LEFT SIDEBAR</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Product/>
      <Footer/>
    </>
  );
}
export default ProductList;
