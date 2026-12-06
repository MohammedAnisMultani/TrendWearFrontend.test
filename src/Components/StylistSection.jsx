import { Sparkles } from 'lucide-react'
import React from 'react'
import { img } from '../lib/img'

const openStylist = () => window.dispatchEvent(new Event('open-stylist'))

const StylistSection = () => {
  return (
    <section id='stylist' 
    className='mx-auto mb-10 max-w-7xl px-4 pt-16 sm:px-8'>
        <div className='grid items-center lg:grid-cols-2 gap-8 rounded-3xl bg-sand p-6 sm:p-8 lg:gap-8 lg:p-16'>

            {/* Left side text and button */}
        <div>
                <p className='text-sm font-semibold uppercase tracking-widest text-gold'>AI Stylist</p>
                <h2 className='mt-2 font-display text-4xl font-bold lg:text-5xl'>
                      Tell us the occasion. We'll style the look.
                </h2>

         <div className="mt-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-sm font-semibold text-white">1</span>
              <p>Share the occasion and your budget.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-sm font-semibold text-white">2</span>
              <p>Get a full outfit picked from our catalog.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-sm font-semibold text-white">3</span>
              <p>Add the whole look to your cart in one tap.</p>
            </div>
          </div>

      <div className='mt-10 text-white'>
          <button
            type="button"
            onClick={openStylist}
            className="mt-8 flex h-12 items-center gap-2 rounded-full bg-forest px-6 font-semibold text-white hover:bg-forest-soft transition hover:-translate-y-1 active:scale-95"
          >
            <Sparkles size={18} className="text-accent" />
            Try the stylist
          </button>
      </div>

            </div>

            {/* Right */}
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl transition-transform duration-500 hover:scale-105">
                <div className="flex items-center gap-2 bg-forest px-4 py-3 font-display font-semibold text-white">
                    <Sparkles size={16} className='text-accent'/>
                    Trendz Stylist
                </div>

            <div className="flex flex-col gap-3 p-4 text-sm">
                 <p className="max-w-xs rounded-2xl border border-line bg-ivory p-3">
                    Hi! I'm your TrendzWear stylist. Tell me the occasion and your budget.
                </p>

                 <p className="max-w-xs self-end rounded-2xl bg-forest p-3 text-white">
                    Wedding this weekend. What should I wear?
                </p>

                 <p className="max-w-xs rounded-2xl border border-line bg-ivory p-3">
                    Here's a look that works for a festive evening:
                </p>

                {/* Product Reference */}
            <div className='flex gap-3'>
                     <div className="flex-1 rounded-xl border border-line p-2">
                <img
                  src={img('Anarkali.png', 300)}
                  alt="Anarkali"
                  className="h-24 w-full rounded-lg bg-card object-cover"
                />
                <p className="mt-1 text-xs font-semibold">Anarkali</p>
            </div>
            <div className="flex-1 rounded-xl border border-line p-2">
                <img
                  src={img('Saree.png', 300)}
                  alt="Saree"
                  className="h-24 w-full rounded-lg bg-card object-cover"
                />
                <p className="mt-1 text-xs font-semibold">Saree</p>
            </div>
          </div>
        <p className="rounded-full bg-accent p-3 text-center font-semibold text-forest">
              Add all to cart
            </p>
        
            </div>

            </div>
        </div>
    </section>
  )
}

export default StylistSection