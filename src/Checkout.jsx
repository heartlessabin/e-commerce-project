import Header from "./Header";
import Footer from "./Footer";
import { useSelector } from "react-redux";

function Checkout() {
  const billingDetails = [
    {
      name: "Company name (optional) *",
      type: "text",
      placeholder: "",
    },
    {
      name: "Country *",
      type: "select",
      options: ["Australia", "Romania", "Mexico", "Canada", "Bangladesh"],
      placeholder: "",
    },
    {
      name: "Street address *",
      twoInputs: true,
      fields: [
        { placeholder: "House number and street name" },
        { placeholder: "Apartment, suite,unit etc. (optional)" },
      ],
    },
    {
      name: "Town / City *",
      type: "text",
      placeholder: "",
    },
    {
      name: "District *",
      type: "select",
      options: ["Sydney", "Brisbane", "Adelaide", "Hobart", "Melbourne"],
      placeholder: "",
    },
    {
      name: "Postcode / ZIP (optional) *",
      type: "text",
      placeholder: "",
    },
    {
      name: "Phone *",
      type: "text",
      placeholder: "",
    },
    {
      name: "Email Address *",
      type: "text",
      placeholder: "",
    },
  ];

  const cartItems = useSelector((state) => state.cart.items);
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price.replace("$", "")) * item.quantity,
    0,
  );

  return (
    <>
      <Header />
      <div className="breadcrumb pt-40 pb-20  bg-[#f4f5f7]">
        <div className="container mx-auto md:px-5">
          <div className="2xl:flex 2xl:items-center 2xl:justify-between 2xl:mx-36  max-sm:flex max-sm:flex-col max-sm:items-center md:flex md:justify-between md:items-center">
            <div className="text-center md:text-left">
              <h1 className="text-[36px] font-semibold ">Checkout</h1>
            </div>
            <div>
              <ul className="flex text-sm font-semibold">
                <a href="/">
                  <li>HOME</li>
                </a>
                <li className="px-2">/</li>
                <li className="text-[#777777]">CHECKOUT</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="checkout border-b border-[#ededed] lg:py-[90px] md:py-[80px] py-[50px]">
        <div className="customer-info">
          <div className="container mx-auto">
            <div className="grid grid-cols-12 lg:gap-x-[25px]  max-md:gap-y-[30px] 2xl:mx-36">
              <div className="xl:col-span-7 lg:col-span-6 col-span-12">
                <div className="customer-zone flex items-center bg-[#f4f5f7] p-[14px_30px_14px]">
                  <div className="icon text-green-500 mr-[10px]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="green"
                      stroke="white"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      class="lucide lucide-circle-check-icon lucide-circle-check"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <h2 className="title text-[16px] font-semibold leading-[28px] max-sm:whitespace-nowrap max-sm:text-ellipsis overflow-hidden">
                    Returning customer?
                    <button
                      type="button"
                      className="cursor-pointer ml-[5px] transition-all hover:text-[#dcb14a]"
                    >
                      Click here to login
                    </button>
                  </h2>
                </div>
              </div>
              <div className="xl:col-span-5 lg:col-span-6 col-span-12">
                <div className="coupon-zone flex items-center bg-[#f4f5f7] p-[14px_30px_14px]">
                  <div className="icon text-green-500 mr-[10px]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="green"
                      stroke="white"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      class="lucide lucide-circle-check-icon lucide-circle-check"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <h2 className="title text-[16px] font-semibold leading-[28px] max-sm:whitespace-nowrap max-sm:text-ellipsis overflow-hidden">
                    Have a coupon?
                    <button
                      type="button"
                      className="cursor-pointer ml-[5px] transition-all hover:text-[#dcb14a]"
                    >
                      Click here to enter your code
                    </button>
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="checkout-wrap pt-[25px]">
          <div className="container mx-auto">
            <div className="grid grid-cols-12 lg:gap-x-[25px] max-md:gap-y-[50px] 2xl:mx-36">
              <div className="lg:col-span-7 col-span-12">
                <div className="billing">
                  <h2 className="title text-[18px] mb-[30px] font-semibold">
                    Billing Details
                  </h2>
                  <form className="billing-form">
                    <div className="group-field flex mb-[20px]">
                      <div className="flex flex-col w-full mr-[25px]">
                        <label for="billing-first-name" className="mb-[5px]">
                          First name *
                        </label>
                        <input
                          className="border border-[#e8e8e8] focus-visible:outline-0 placeholder:text-[#7b7975] py-[10px] px-[20px] w-full h-[50px]"
                          type="text"
                          id="billing-first-name"
                        ></input>
                      </div>
                      <div className="flex flex-col w-full">
                        <label for="billing-last-name" className="mb-[5px]">
                          Last name *
                        </label>
                        <input
                          className="border border-[#e8e8e8] focus-visible:outline-0 placeholder:text-[#7b7975] py-[10px] px-[20px] w-full h-[50px]"
                          type="text"
                          id="billing-last-name"
                        ></input>
                      </div>
                    </div>
                    {billingDetails.map((item, index) => (
                      <div key={index} className="mb-[20px]">
                        <label htmlFor={item.id} className="mb-[5px] block">
                          {item.name}
                        </label>

                        {/* Two Inputs */}
                        {item.twoInputs ? (
                          <div className="flex flex-col gap-4">
                            {item.fields.map((field, i) => (
                              <input
                                key={i}
                                type="text"
                                placeholder={field.placeholder}
                                className="border border-[#e8e8e8] focus-visible:outline-0 placeholder:text-[#7b7975] py-[10px] px-[20px] w-full h-[50px]"
                              />
                            ))}
                          </div>
                        ) : item.type === "select" ? (
                          /* Dropdown */
                          <select className="border border-[#e8e8e8] focus-visible:outline-0 py-[10px] px-[20px] w-full h-[50px]">
                            {item.options.map((option, i) => (
                              <option key={i} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        ) : (
                          /* Normal Input */
                          <input
                            type={item.type}
                            id={item.id}
                            placeholder={item.placeholder}
                            className="border border-[#e8e8e8] focus-visible:outline-0 placeholder:text-[#7b7975] py-[10px] px-[20px] w-full h-[50px]"
                          />
                        )}
                      </div>
                    ))}
                    <div className="Additional-info">
                      <h3 className="text-[18px] mb-[15px] font-medium">
                        Additional information
                      </h3>
                      <div className="flex flex-col w-full lg:mb-[20px]">
                        <label for="billing-notes" className="mb-[5px]">
                          Order notes (optional)
                        </label>
                        <textarea
                          className="border border-[#e8e8e8] focus-visible:outline-0 placeholder:text-[#7b7975] py-[10px] px-[20px] w-full min-h-[120px]"
                          type="text"
                          id="billing-notes"
                        ></textarea>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <div className="lg:col-span-5 col-span-12">
                <div className="order-info">
                  <div className="inner bg-[#f6f6f6] border border-[#bfbfbf] p-[40px_45px_50px]">
                    <h2 className="title text-[18px] mb-[20px]">Your order</h2>

                    <table className="w-full text-sm text-left">
                      <thead className="text-[18px] bg-[#f4f5f7]">
                        <tr>
                          <th scope="col" className="font-normal py-3">
                            Product
                          </th>
                          <th
                            scope="col"
                            className="font-normal py-3 text-right"
                          >
                            Total
                          </th>
                        </tr>
                      </thead>
                      <tbody className="border-t border-[#cdcdcd]">
                        {cartItems.map((item) => (
                          <tr
                            key={item.id}
                            className="border-t border-[#cdcdcd]"
                          >
                            <th
                              scope="row"
                              className="py-[15px] font-normal whitespace-nowrap"
                            >
                              {" "}
                              {item.name} x {item.quantity}
                            </th>
                            <td className="py-[15px] text-right">
                              {" "}
                              $
                              {Number(item.price.replace("$", "")) *
                                item.quantity}
                            </td>
                          </tr>
                        ))}
                        <tr className="border-t border-[#cdcdcd]">
                          <th
                            scope="row"
                            className="py-[15px] font-bold whitespace-nowrap"
                          >
                            Subtotal
                          </th>
                          <td className="py-[15px] text-right"> ${subtotal}</td>
                        </tr>
                        <tr className="border-t border-[#cdcdcd]">
                          <th
                            scope="row"
                            className="py-[15px] font-bold whitespace-nowrap"
                          >
                            Total
                          </th>
                          <td className="py-[15px] text-right"> ${subtotal}</td>
                        </tr>
                      </tbody>
                    </table>
                    <div className="check pt-[30px] border-t border-[#cdcdcd]">
                      <div className="payment-info pb-[20px]">
                        <h2 className="text-[18px] mb-[10px] font-semibold">
                          Check payments
                        </h2>
                        <p>
                          Please send a check to Store Name, Store Street, Store
                          Town, Store State / County, Store Postcode.
                        </p>
                      </div>
                      <div className="payment-info">
                        <h2 className="text-[18px] mb-[10px] font-semibold">
                          What is Paypal?
                        </h2>
                        <p>
                          Pay via PayPal; you can pay with your credit card if
                          you don’t have a PayPal account.
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="pt-[35px] font-normal">
                    Your personal data will be used to process your order,
                    support your experience throughout this website, and for
                    other purposes described in our
                    <a href="/error" className="font-semibold ml-[5px]">
                      privacy policy.
                    </a>
                  </p>
                  <div className="payment-btn-wrap pt-[35px]">
                    <button
                      type="submit"
                      className="bg-[#222222] text-white w-full px-[42px] h-[46px] leading-[44px] cursor-pointer"
                    >
                      Place Order
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
export default Checkout;
