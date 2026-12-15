/** Home "How Mother Bhojan works" — two journeys, four steps each (MB-33 onboarding + customer order flow). */
export type HowItWorksStep = {
  title: string
  body: string
  /** Short outcome label shown when the step is active. */
  chip: string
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
      title: 'Answer four quick questions',
      body: 'A private eligibility check. A “No” isn’t a dead end — we’ll show you what helps.',
      chip: 'Eligible',
    },
    {
      title: 'Tell us about your cooking',
      body: 'Your name, WhatsApp number, area, cuisine and signature dishes.',
      chip: 'Application sent',
    },
    {
      title: 'Share kitchen photos',
      body: 'A photo of your kitchen and one of you — real, not staged.',
      chip: 'Photos added',
    },
    {
      title: 'Book your home visit',
      body: 'Pick a time. Our team confirms on WhatsApp and guides you to your first order.',
      chip: 'Visit booked',
    },
  ],
}

export const HOW_IT_WORKS_JOURNEYS = [FAMILY_JOURNEY, KITCHEN_JOURNEY] as const
