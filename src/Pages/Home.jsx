import About from "../Components/About"
import Category from "../Components/Category"
import Collections from "../Components/Collections"
import Hero from "../Components/Hero"
// import Filter from "../Components/Filter"
import Navbar from "../Components/Navbar"
import Slider from "../Components/Slider"
import TrustStrip from "../Components/TrustStrip"

const Home = () => {


return(
    <>
    <Navbar/>
    <Hero/>
    <TrustStrip/>
    <div>  
        <Slider/>
    </div>
    {/* <Category/> */}
    <Collections/>
    <About/>
    </>
)
}

export default Home 