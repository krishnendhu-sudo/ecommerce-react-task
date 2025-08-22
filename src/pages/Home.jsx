import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BestOffer from '../components/BestOffer'
import OurPolices from '../components/OurPolices'


const Home = () => {
  return (
    <div>
      <Hero /> 
      <LatestCollection />
      <BestOffer/>
      <OurPolices/>
    </div>
  )
}

export default Home
