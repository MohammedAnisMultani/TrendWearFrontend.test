import About from "../Components/About"
import Category from "../Components/Category"
import Collections from "../Components/Collections"
import Hero from "../Components/Hero"
// import Filter from "../Components/Filter"
import Navbar from "../Components/Navbar"
import Reveal from "../Components/Reveal"
import Slider from "../Components/Slider"
import StylistSection from "../Components/StylistSection"
import TrustStrip from "../Components/TrustStrip"

const Home = () => {


return(
    <>
    <Navbar/>
    <Reveal><Hero/></Reveal>
    <TrustStrip/>
    {/* <div>  
        <Slider/>
    </div> */}
    {/* <Category/> */}
    <Reveal><Collections/></Reveal>
    <Reveal><StylistSection/></Reveal>
    <About/>
    </>
)
}

export default Home 