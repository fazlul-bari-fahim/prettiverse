import BestSeller from "../Components/Homepage/BestSeller";
import FlashSell from "../Components/Homepage/FlashSell";
import Hero from "../Components/Homepage/Hero";
import NewArrivals from "../Components/Homepage/NewArrivals";
import ShopByCategory from "../Components/Homepage/ShopByCategory";
import ShopByScreenConcern from "../Components/Homepage/ShopByScreenConcern";
import WhyPrettiverse from "../Components/Homepage/WhyPrettiverse";

const Homepage = () => {
    return (
        <div>
        <Hero/>
        <ShopByCategory/>
        <BestSeller/>
        <NewArrivals/>
        <FlashSell/>
        <ShopByScreenConcern/>
        <WhyPrettiverse/>
        </div>
    );
};

export default Homepage;