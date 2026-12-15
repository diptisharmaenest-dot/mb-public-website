'use client'

import { FiClipboard, FiClock } from 'react-icons/fi'
import SolutionShowcase from './SolutionShowcase'
import kitchenCounter from '@/assets/images/hero-light-kitchen-poster.jpg'

const SoloKitchen = () => {
  return (
    <SolutionShowcase
      id="independent-chefs"
      bannerImage={kitchenCounter}
      bannerAlt="A home kitchen counter with fresh vegetables and a pot on the stove"
      scriptText="Independent chefs"
      heading="Run your kitchen solo. Manage every order like a pro"
      subText="Manage all your orders, customers, deliveries and more with one easy-to-use tool."
      cards={[
        {
          title: 'Keep orders organized',
          description: 'Track incoming requests, update statuses, and stay in control even during peak hours.',
          icon: FiClipboard,
        },
        {
          title: 'See what to prep next',
          description: 'Use a clean dashboard to prioritize dishes, prep timing, and customer communication.',
          icon: FiClock,
        },
      ]}
      highlightText="All your kitchen workflows stay in one place, so you can focus on quality without getting buried in admin."
      highlightTone="primary"
          />
  )
}

export default SoloKitchen
