import React from 'react'
import '../Styles/Hero.css'
import { img } from '../lib/img'
const Hero = () => {
  return (
  
    <>
    <div className='mx-6 sm:mx-auto mt-10 max-w-7xl' >
        <img className='mb-3 rounded-4xl shadow-2xl' src={img('treadwear-coverpage.png')} alt="" />
    </div>
    </>
  )
}

export default Hero


// import { Link } from 'react-router-dom'
// import { img } from '../lib/img'

// const Hero = () => {
//   return (
//     <section className="mx-auto max-w-[1344px] px-4 pt-6 sm:px-8">
//       <Link to="/filterAllProducts" aria-label="Shop all TrendzWear products">
//         <img
//           src={img('treadwear-coverpage', 1600)}
//           alt="TrendzWear: style that speaks you. Shop now"
//           width="1859"
//           height="846"
//           fetchPriority="high"
//           className="h-auto w-full rounded-[20px] sm:rounded-[28px]"
//         />
//       </Link>
//     </section>
//   )
// }

// export default Hero