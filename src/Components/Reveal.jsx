import React from 'react'
import {motion} from 'framer-motion'
import { Opacity } from 'lucide-react'

const Reveal = ({children}) => {
  return (
    <motion.div
    initial={{Opacity:0, y:50}}
    whileInView={{Opacity:1, y:0}}
    viewport={{once:false, amount:0.1}}
    transition={{duration:0.6}}
    >
        {children}
    </motion.div>
  )
}

export default Reveal