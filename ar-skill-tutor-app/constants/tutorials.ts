export const FIX_LEAKY_FAUCET_TUTORIAL = {
  id: 'fix-leaky-faucet',
  title: 'Fix a Leaky Faucet',
  steps: [
    {
      step: 1,
      title: 'Identify the Main Water Valve',
      description: 'Locate the main water valve for your house or apartment. It is usually found near the water meter or where the main water line enters your home.',
      arElements: [], // Placeholder for AR elements
    },
    {
      step: 2,
      title: 'Turn Off the Main Water Valve',
      description: 'Once located, turn the handle of the main water valve clockwise until it is completely off. This will stop the water supply to your home.',
      arElements: [{
        type: 'arrow',
        position: [0.1, 0.2, -0.5], // Example position relative to the camera
        scale: [0.1, 0.1, 0.1],
        rotation: [0, 90, 0], // Example rotation
      }],
    },
    {
      step: 3,
      title: 'Identify the Leaky Faucet',
      description: 'Go to the bathroom or kitchen where the leaky faucet is located. Confirm it is the correct faucet.',
      arElements: [],
    },
    {
      step: 4,
      title: 'Place a Bucket Under the Leaky Faucet',
      description: 'Place an empty bucket or container directly under the leaky faucet to catch any residual water.',
      arElements: [],
    },
    {
      step: 5,
      title: 'Turn Off the Faucet Handles',
      description: 'Ensure both the hot and cold water handles on the leaky faucet are completely turned off.',
      arElements: [],
    },
  ],
};

export type TutorialStep = typeof FIX_LEAKY_FAUCET_TUTORIAL.steps[0];
export type Tutorial = typeof FIX_LEAKY_FAUCET_TUTORIAL;