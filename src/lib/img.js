// Cloudinary image links ek hi jagah se bante hain.

const CLOUD = import.meta.env.VITE_CLOUDINARY_CLOUD || 'vnkjt5hv'

export const img = (name, width) => {
  if (!name) return ''
  if (name.startsWith('http')) return name
  const file = name.split(/[\\/]/).pop()
  const id = file.replace(/\.[^.]+$/, '').trim().replace(/\s+/g, '_')
  const size = width ? `,w_${width}` : ''
  return `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_auto${size}/${encodeURIComponent(id)}`
}

// _____________
// const CLOUD = import.meta.env.VITE_CLOUDINARY_CLOUD || 'vnkjt5hv'

// export const img = (name, width) => {
//   const id = name.replace(/\.[^.]+$/, '')
//   const size = width ? `,w_${width}` : ''

//   return `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_auto${size}/${id}`
// }

// ________