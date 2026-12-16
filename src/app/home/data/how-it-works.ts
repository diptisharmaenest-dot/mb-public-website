/** Home "How Mother Bhojan works" — two journeys, four steps each (MB-33 onboarding + customer order flow). */
export type HowItWorksStep = {
  title: string
  body: string
  /** Short outcome label shown when the step is active. */
  chip: string
  /** Optional phrase inside `body` to emphasise. */
  highlight?: string
}

export type HowItWorksJourney = {
  id: 'family' | 'kitchen'
  tabLabel: string
  /** Short tab label for phones. */
  tabShort: string
  kicker: string
  title: string
  steps: [HowItWorksStep, HowItWorksStep, HowItWorksStep, HowItWorksStep]
}

export const FAMILY_JOURNEY: HowItWorksJourney = {
  id: 'family',
  tabLabel: 'I want to order food',
  tabShort: 'Order food',
  kicker: 'For families',
  title: 'Order home food',
  steps: [
    {
      title: 'Find a verified kitchen near you',
      body: "See home kitchens within 5 km — each one audited, with the cook's name and face.",
      chip: 'Verified kitchens near you',
    },
    {
      title: 'Choose your meal',
      body: 'Browse the menu and add what your family will enjoy.',
      chip: 'Browse the menu',
    },
    {
      title: 'Confirm & pay',
      body: 'Verify your number with an OTP and pay securely by UPI, card or net banking.',
      chip: 'Paid · cooking now',
    },
    {
      title: 'Delivered warm to your door',
      body: "Track it as it's accepted, picked up and delivered — in biodegradable packaging.",
      chip: 'Delivered warm',
    },
  ],
}

export const KITCHEN_JOURNEY: HowItWorksJourney = {
  id: 'kitchen',
  tabLabel: 'I want to cook from home',
  tabShort: 'Cook from home',
  kicker: 'For home cooks',
  title: 'Open your kitchen',
  steps: [
    {
      title: 'Your Community Manager calls you',
      body: 'Within 24 hours of your application, to learn about your cooking and your kitchen.',
      chip: 'Call done',
    },
    {
      title: 'Hygiene check & kitchen verification',
      body: 'We visit your home and check your kitchen against our hygiene standards.',
      chip: 'Kitchen verified',
    },
    {
      title: 'Chef tasting & approval',
      body: 'A Mother Bhojan chef tastes your food and approves your menu — together with your Community Manager.',
      highlight: 'together with your Community Manager',
      chip: 'Menu approved',
    },
    {
      title: 'Your kitchen opens',
      body: 'Your kitchen goes live on the Mother Bhojan app and starts receiving orders.',
      chip: 'Kitchen live',
    },
  ],
}

export const HOW_IT_WORKS_JOURNEYS = [FAMILY_JOURNEY, KITCHEN_JOURNEY] as const
