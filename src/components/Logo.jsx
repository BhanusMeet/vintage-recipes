// Brand wordmark (from the official logo). Two tints so it reads on light and dark grounds.
export const asset = (p) => import.meta.env.BASE_URL + p.replace(/^\//, '')
export default function Logo({ tone = 'green', className = 'h-11' }) {
  return <img src={asset(`brand/wordmark-${tone}.png`)} alt="Vintage Recipes — Necessarily Luxurious" className={`w-auto select-none ${className}`} draggable="false" />
}
