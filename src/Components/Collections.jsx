import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { img } from '../lib/img'
import {motion} from 'framer-motion'

const tiles = [
  { to: '/men', label: 'Men', front: 'home.men.front.collection.png', back: 'home.men.collection.png' },
  { to: '/women', label: 'Women', front: 'home.women.front.collection.png', back: 'home.women.collection.png' },
  { to: '/kids', label: 'Kids', front: 'home.kids.front.collection.png', back: 'home.kids.collection.png' },
  { to: '/accessories', label: 'Accessories', front: 'home.accessories.front.collection.png', back: 'home.accessories.collection.png' },
]

const Collections = () => {
  return (
    <section id="Category" className="mx-auto max-w-[1344px] px-4 py-14 sm:px-8 sm:py-16">
      {/* Heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">Shop by category</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Find your collection
          </h2>
        </div>
        <Link to="/filterAllProducts" className="border-b-2 border-accent pb-0.5 font-semibold">
          View all products
        </Link>
      </div>

      {/* Tiles: phone pe 2, laptop pe 4 */}
      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {tiles.map((t) => (
         <motion.div
         initial={{opacity:0, y:50}}
         whileInView={{opacity:1, y:0}}
         viewport={{once:false, amount:0.2}}
         transition={{duration:1    }}

         >
             <Link
            key={t.to}
            to={t.to}
            className="group relative block aspect-square [perspective:1000px]"
          >
            {/* Ye hissa palatta hai */}
            <div className="absolute inset-0 transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
              <img
                src={img(t.front, 600)}
                alt={`${t.label} collection`}
                loading="lazy"
                className="absolute inset-0 h-full w-full rounded-3xl object-cover [backface-visibility:hidden]"
              />
              <img
                src={img(t.back, 600)}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full rounded-3xl object-cover [backface-visibility:hidden] [transform:rotateY(180deg)]"
              />
            </div>

            {/* Label (ye nahi palatta) */}
            <span className="absolute bottom-2.5 left-2.5 flex items-center gap-3 rounded-full bg-white py-1 pl-3.5 pr-1 font-display text-[15px] font-semibold sm:bottom-4 sm:left-4 sm:gap-3.5 sm:py-1.5 sm:pl-[18px] sm:pr-1.5 sm:text-lg">
              {t.label}
              <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-forest text-white group-hover:bg-gold sm:h-10 sm:w-10">
                <ArrowUpRight    size={16} /> 
              </span>
            </span>
          </Link>
         </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Collections