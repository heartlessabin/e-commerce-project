import Header from "./Header";
import Footer from "./Footer";
import { useState } from "react";

function Login() {
  const [showRegister, setShowRegister] = useState(false);

 fetch("https://fakestoreapi.com/auth/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    username: "mor_2314",
    password: "83r5^_"
  })
})
.then(res => res.json())
.then(data => console.log(data));

  return (
    <>
      <Header />
      <div className="breadcrumb pt-40 pb-20  bg-[#f4f5f7]">
        <div className="container mx-auto md:px-5">
          <div className="2xl:flex 2xl:items-center 2xl:justify-between 2xl:mx-36  max-sm:flex max-sm:flex-col max-sm:items-center md:flex md:justify-between md:items-center">
            <div>
              <h1 className="text-[36px] font-semibold max-sm:mb-[15px]">
                Login
              </h1>
            </div>
            <div>
              <ul className="flex text-sm font-semibold">
                <a href="/">    
                  <li>HOME</li>
                </a>
                <li className="px-2">/</li>
                <li className="text-[#777777]">LOGIN</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="border-b border-[#ededed] xl:py-[155px] lg:py-[100px] md:py-[80px] py-[50px] max-sm:px-4">
        <div className="container mx-auto 2xl:max-w-lg md:max-w-lg">
          <ul className="flex pb-[50px] justify-center">
            <li className="login active mr-[45px]">
              <span
                onClick={() => setShowRegister(false)}
                className={`font-semibold text-[24px] cursor-pointer leading-[42px] ${
                  !showRegister ? "text-black" : "text-[#666666]"
                }`}
              >
                Login
              </span>
            </li>
            <li className="login text-[#666666] mr-[45px]">
              <span
                onClick={() => setShowRegister(true)}
                className={`font-semibold text-[24px] cursor-pointer leading-[42px] ${
                  showRegister ? "text-black" : "text-[#666666]"
                }`}
              >
                Our Register
              </span>
            </li>
          </ul>
          {!showRegister && (
            <div className="login-content tab-style-common">
              <form className="login-form">
                <h3 className="tittle text-[18px] mb-[25px] font-semibold">
                  Login your account
                </h3>
                <div className="single-field mb-[30px]">
                  <input
                    className="border border-[#cccccc] focus-visible:outline-0 text-[#666666] py-[10px] px-[20px] w-full h-[50px]"
                    type="text"
                    placeholder="Username"
                  />
                </div>
                <div className="single-field mb-[30px]">
                  <input
                    className="border border-[#cccccc] focus-visible:outline-0 text-[#666666] py-[10px] px-[20px] w-full h-[50px]"
                    type="password"
                    placeholder="Password"
                  />
                </div>
                <div className="single-field flex justify-between items-center mb-[30px]">
                  <label className="flex cursor-pointer" htmlFor="rememberme">
                    <input
                      className="cursor-pointer"
                      type="checkbox"
                      id="rememberme"
                    />
                    <span className="text-[14px] ml-[15px]">Remember me</span>
                  </label>
                  <a href="/error" className="text-[14px] cursor-pointer hover:text-[#deb757]">
                    Lost your password?
                  </a>
                </div>
                <div className="button-wrap">
                  <button
                    type="submit"
                    className="flex justify-center items-center cursor-pointer text-white bg-black leading-[38px] text-[15px] h-[50px] w-full hover:bg-[#212529] px-[40px]"
                  >
                    Login
                  </button>
                </div>
              </form>
            </div>
          )}
          {showRegister && (
            <div className="register-content tab-style-common">
              <form className="register-form">
                <h3 className="title text-[18px] mb-[25px] font-semibold">
                  Register An Account
                </h3>
                <div className="single-field mb-[30px]">
                  <input
                    className="border border-[#cccccc] focus-visible:outline-0 text-[#666666] py-[10px] px-[20px] w-full h-[50px]"
                    type="text"
                    placeholder="Username"
                  />
                </div>
                <div className="single-field mb-[30px]">
                  <input
                    className="border border-[#cccccc] focus-visible:outline-0 text-[#666666] py-[10px] px-[20px] w-full h-[50px]"
                    type="text"
                    placeholder="Email address"
                  />
                </div>
                <div className="single-field mb-[30px]">
                  <input
                    className="border border-[#cccccc] focus-visible:outline-0 text-[#666666] py-[10px] px-[20px] w-full h-[50px]"
                    type="password"
                    placeholder="Password"
                  />
                </div>
                <p className="lg:max-w-[495px] mt-[20px] mb-[25px]">
                  Your personal data will be used to support your experience
                  throughout this website, to manage access to your account, and
                  for other purposes described in our
                  <a href="/error" className="ml-2 font-semibold">privacy policy.</a>
                </p>
                <div className="button-wrap">
                  <button
                    type="submit"
                    className="flex justify-center items-center cursor-pointer text-white bg-black leading-[38px] text-[15px] h-[50px] w-full hover:bg-[#212529] px-[40px]"
                  >
                    Register
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
export default Login;
