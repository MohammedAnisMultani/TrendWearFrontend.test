import { useContext, useEffect, useState } from 'react'
import '../Styles/Navbar.css'
import { Link, Navigate, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Badge } from 'antd';
import { CartContext } from './CartContext';
import { img } from '../lib/img';
import React from 'react'
import { Shirt, Menu, Search, User, ShoppingBag, X } from 'lucide-react';


const links = [
    {to:'/', label:'Home', end:true},
    {to:'/men', label:'Men'},
    {to:'/women', label:'Women'},
    {to:'/kids', label:'Kids'},
    {to:'/accessories', label:'Accessories'},
]

const Logo = () => (
    <Link to='/' className='flex items-center gap-2 font-display text-2xl font-bold text-forest'>
        <Shirt size={28}/>
        <span>Trendz<span className='text-gold'>Wear</span> </span>
    </Link>
)

//Laptop Menu link style:
const navClass = ({ isActive }) => {
  if (isActive) {
    return 'rounded-full px-4 py-2 font-medium bg-forest text-white'
  }
  return 'rounded-full px-4 py-2 font-medium text-ink hover:bg-sand'
}

// Phone wale menu ke links ka style
const drawerClass = ({ isActive }) => {
  if (isActive) {
    return 'rounded-2xl px-4 py-3.5 font-display text-xl font-semibold bg-forest text-white'
  }
  return 'rounded-2xl px-4 py-3.5 font-display text-xl font-semibold text-ink hover:bg-sand'
}



const Navbar = () => {
    const[menuOpen, setMenuOpen] = useState(false)
    const[query, setQuery] = useState('')
    const {cart} = useContext(CartContext)
    const navigate = useNavigate()
    const location = useLocation()

//Page badalne par phone ka menu band ho jaye
useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

const onSearch = (e) => {
e.preventDefault() 
    navigate('/filterAllProducts', {state:{q:query.trim()}})
}

  return (
    <>
    {/* Upar ki black line */}
    <div className='bg-ink px-4 py-2.5 text-center text-sm text-white'>
        New season is live.{' '}
        <Link to='/women'
        className='font-semibold text-accent underline'
        >
        Shop the drop
        </Link>
    </div>


    <header className='sticky top-0 z-40 border-b bg-ivory border-line'>
        <div className='mx-auto flex items-center max-w-[1344px] gap-3 px-4 py-3 sm:px-8 lg:gap-8'>
         
         {/* Hamburger */}
         <button type='button'
         onClick={()=>setMenuOpen(true)}
         className='flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white lg:hidden'
         >
            <Menu size={22}/>
            
         </button>
         
            <Logo/>

        {/* Menu - Laptop */}
        <nav className='hidden items-center gap-2 lg:flex'>
            {links.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end}
                className={navClass} >
                    {l.label}
                </NavLink>
            ))}
        </nav>

            {/* Right: Search, Login, Cart */}
            <div 
            className='ml-auto flex flex-1 items-center justify-end gap-2.5'>
                <form onSubmit={onSearch}
                className='hidden h-12 max-w-[420px] flex-1 items-center gap-2.5 rounded-full border border-line bg-white px-4 md:flex'
                >
                    <Search size={20} className='text-muted'/>
                    <input 
                    type="search" 
                    value={query}
                    onChange={(e)=>setQuery(e.target.value)}
                    placeholder='Search Kurtis, jackets, sarees'
                    className='min-w-0 flex-1 bg-transparent outline-none'
                    />
                </form>

                {/* Login Icon */}
                <Link to='/Login'
                className='flex items-center justify-center h-12 w-12 border rounded-full border-line bg-white'
                >
                <User size={21}/>
                </Link>

                {/* Cart Icon */}
                <Link to='/Cart'
                className='flex border bg-forest px-4 text-white sm:px-5 h-12 gap-2 items-center rounded-full font-semibold transition hover:bg-gold active:scale-95'
                >
                <ShoppingBag size={20}/>
                <span className='hidden sm:inline'>Cart</span>
                <span
                className='flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-accent px-1.5 text-[13px] font-bold text-forest'
                >{cart.length}</span>
                </Link>
            </div>

        </div>
    </header>
    
    {/* Phone ka menu */}

     {/* Phone ka menu (hamburger dabane par khulta hai) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* andhera piche, dabane par band */}
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-ink/50"
          />

          <div className="absolute left-0 top-0 flex h-full w-[min(86vw,360px)] flex-col gap-6 bg-ivory p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white"
              >
                <X size={22} />
              </button>
            </div>

            <form
              onSubmit={onSearch}
              className="flex h-12 items-center gap-2.5 rounded-full border border-line bg-white px-4"
            >
              <Search size={20} className="text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                placeholder="Search products"
                className="min-w-0 flex-1 bg-transparent outline-none"
              />
            </form>

            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  className={drawerClass}
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar




// ____________________________
// OLD CODE
// const Navbar = () => {

   
//     const navigate = useNavigate() 
//     const { cart } = useContext(CartContext)




// return(
//     <>
//     <section id="nav-container-main" className='!bg-green-900' >
//         <div id="nav-left-logo">
//             <img className='pl-4 w-55 !h-10 ' src={img('trendzwear-logo-updated')} alt="" />
//         </div>
//         <div className='' id="nav-center-search">
//             <input className='bg-white p-4' onClick={()=>navigate('/filterAllProducts')} type="text" placeholder='search...'/>
//             <button className='flex items-center bg-white p-4 pl-3 pr-16 rounded-r-full font-bold hover:bg-yellow-500 hover:!text-white hover:cursor-pointer transition duration-300'>search</button>
//         </div>
        
        
//         <div id="nav-right-links" className='flex pt-1 items-center justify-center space-x-5 pr-5 text-white'>
            
    
//             <Link to='/'>
//             <div className='flex flex-col items-center relative group hover:cursor-pointer'> 
//                 <span className="material-symbols-outlined hover:text-yellow-300">home</span>
//                 <p className='text-xs'>Home</p>
//                 <span className='absolute left-0 bottom-2 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300' ></span>
//             </div>
//             </Link>
            
//             <a href="#Category">
//                 <div className='flex flex-col items-center relative group hover:cursor-pointer'>
//                 <span className="material-symbols-outlined hover:text-yellow-300">shopping_bag_speed</span>
//                 <p className='text-xs'>shop</p>
//                  <span className='absolute left-0 bottom-2 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300' ></span>
//             </div> 
//             </a>

//             {/* <button className='nav-cart-btn' onClick={()=>navigate('/Cart')}>Cart</button> */}
//             <div className='flex flex-col items-center relative group hover:cursor-pointer'>
//                 <Badge count={cart.length} size="small" color="#eab308" offset={[-2, 2]}>
//     <span onClick={()=>navigate('/Cart')} className="material-symbols-outlined text-white hover:text-yellow-300">shopping_cart</span>
// </Badge>
//                     <p className='text-xs'>Cart</p>
//                  <span className='absolute left-0 bottom-2 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300' ></span>
//             </div>

//             <div className='flex flex-col items-center relative group hover:cursor-pointer'>
//                 <span className="material-symbols-outlined hover:text-yellow-300">account_circle</span>
//                 <p className='text-xs'>account</p>
//                 <span className='absolute left-0 bottom-2 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300' ></span>
//             </div>
            
//         </div>
//     </section>
//     </>
// )
// }

// export default Navbar 