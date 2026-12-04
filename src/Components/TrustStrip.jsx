import React from 'react'

import { Icon, LayoutGrid, ShieldCheck, Sparkles } from 'lucide-react' 

const items = [
  { Icon: ShieldCheck, title: 'Secure checkout', text: 'UPI, cards and wallets via Razorpay' },
  { Icon: Sparkles, title: 'Your own AI stylist', text: 'Outfits built from the catalog' },
  { Icon: LayoutGrid, title: 'Four collections', text: 'Men, women, kids and accessories' },
]
const TrustStrip = () => {
  return (
    <section className="mx-auto max-w-[1344px] px-4 pt-2 sm:px-8">
      <ul className="flex flex-row justify-between gap-2 sm:gap-6">
        {items.map(({ Icon, title, text }) => (
          <li
            key={title}
            className="flex flex-1 flex-col items-center gap-2 text-center sm:flex-none sm:flex-row sm:gap-3.5 sm:text-left"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mist text-forest sm:h-12 w-5 sm:w-12">
              <Icon size={20} />
            </span>
            <span>
              <strong className="block text-xs font-semibold leading-tight sm:text-base">{title}</strong>
              <span className="hidden text-sm text-muted sm:block">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TrustStrip