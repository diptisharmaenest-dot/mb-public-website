'use client'

import { FiShield, FiSliders } from 'react-icons/fi'
import SolutionShowcase from './SolutionShowcase'
import homeKitchen from '@/assets/images/how-it-works/f1-kitchen.jpg'

const Flexibility = () => {
  return (
    <SolutionShowcase
      id="occasional-food-seller"
      scriptText="Occasional Food Sellers"
      bannerImage={homeKitchen}
      bannerAlt="A tidy home kitchen with vegetables ready to cook"
      heading="Cook when it suits you"
      subText="From special drops to pop-ups, handle your occasional food sales effortlessly with one simple tool."
      cards={[
        {
          title: 'Work your way',
          description: 'Set up custom workflows that match your daily process and keep your service running smoothly.',
          icon: FiSliders,
        },
        {
          title: 'Build customer trust',
          description: 'Use reviews, ratings, and clear communication to make every order feel reliable.',
          icon: FiShield,
        },
      ]}
      highlightText="Whether you sell on schedule, on demand, or through special events, Mother Bhojan adapts to the way you operate."
      highlightTone="yellow"
          />
  )
}

export default Flexibility
