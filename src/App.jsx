import Web from "./Web";
import FeaturedProduct from "./FeaturedProduct";
import BestSelling from "./BestSelling";
import { useEffect } from "react";
import OfferCollection from "./OfferCollection";
import OurBlog from "./OurBlog";
import NewsLetter from "./NewsLetter";
import Footer from "./Footer";


function App() {
 
  const featuredDetails = [
    {
      id: 1,
      image: "/nancy-chair.png",
      name: "Nancy Chair",
      price: "Only $90",
      description:
        "When an unknown printer took a galley of type and scrambled it to make a type specimen book. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.",
    },
    {
      id: 2,
      image: "/table-wood-pine.png",
      name: "Table Wood Pine",
      price: "Only $50",
      description:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpaqui officia deserunt mollit anim id est laborum.",
    },
    {
      id: 3,
      image: "/art-deco-home.png",
      name: "Art Deco Home",
      price: "Only $30",
      description:
        "Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for.",
    }
  ];  
  


  return (
    <>
    
      <div>
        <Web />
      </div>
      <div>
        {featuredDetails.map((featuredDetail, index) => {
          return <FeaturedProduct details={featuredDetail} index={index} />;
        })}
      </div>
      <div>
        <BestSelling />
      </div>
      <div>
        <OfferCollection />
      </div>
      <div>
       <OurBlog/>
      </div>
      <div>
        <NewsLetter/>
      </div>
      <div>
        <Footer/>
      </div>
      
    </>
  );
}

export default App;
