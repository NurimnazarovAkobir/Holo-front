import React from 'react'
import HeroCarousel from '../components/HeroCarousel'
import TileGrid from '../components/TileGrid'
import ContentRows from '../components/ContentRows'
import Footer from '../components/Footer'

export default function Page() {
  return (
    <div>
      <HeroCarousel />
      <TileGrid />
      <ContentRows />
      <Footer />
    </div>
  )
}
