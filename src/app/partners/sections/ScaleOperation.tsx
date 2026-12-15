'use client'

import { FiBookOpen, FiTrendingUp } from 'react-icons/fi'
import SolutionShowcase from './SolutionShowcase'
import heroThali from '@/assets/images/home-v2/hero-thali.jpg'

const ScaleOperation = () => {
  return (
    <SolutionShowcase
      id="small-business-owners"
      scriptText="Small Business Owners"
      bannerImage={heroThali}
      bannerAlt="A home-cooked thali with dal, sabzi and rotis"
      heading="Grow your kitchen. Without growing your costs"
      subText="Spend less time managing your ghost kitchen, food truck or small business, and more time cooking, with one affordable tool."
      cards={[
        {
          title: 'Manage a growing menu',
          description: 'Add new dishes, update pricing, and control inventory from one streamlined backend.',
          icon: FiBookOpen,
        },
        {
          title: 'Showcase best sellers',
          description: 'Highlight top dishes beautifully so customers can browse and order faster.',
          icon: FiTrendingUp,
        },
      ]}
      highlightText="Smart tools help you grow with confidence, keeping operations light while your business reaches more customers."
      highlightTone="secondary"
          />
  )
}

export default ScaleOperation
