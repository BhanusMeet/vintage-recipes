import { useState } from 'react'
import Announcement from '../components/store/Announcement'
import Navbar from '../components/store/Navbar'
import Hero from '../components/store/Hero'
import Categories from '../components/store/Categories'
import Products, { QuickView } from '../components/store/Products'
import Journey from '../components/store/Journey'
import Story from '../components/store/Story'
import Blogs, { BlogReader } from '../components/store/Blogs'
import Reels from '../components/store/Reels'
import Footer from '../components/store/Footer'
import { ScrollProgress, BackToTop } from '../components/Scroll'
import SearchModal from '../components/store/SearchModal'

export default function Storefront() {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [product, setProduct] = useState(null)
  const [blog, setBlog] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const pick = ({ type, item }) => (type === 'product' ? setProduct(item) : setBlog(item))
  return (
    <>
      <ScrollProgress />
      <Announcement />
      <Navbar onSearch={() => setSearchOpen(true)} />
      <main>
        <Hero />
        <Categories active={category} onPick={setCategory} />
        <Products category={category} setCategory={setCategory} query={query} setQuery={setQuery} onOpen={setProduct} />
        <Journey />
        <Story />
        <Blogs onOpen={setBlog} />
        <Reels />
      </main>
      <Footer />
      <BackToTop />
      <QuickView p={product} onClose={() => setProduct(null)} />
      <BlogReader blog={blog} onClose={() => setBlog(null)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onPick={pick} />
    </>
  )
}
