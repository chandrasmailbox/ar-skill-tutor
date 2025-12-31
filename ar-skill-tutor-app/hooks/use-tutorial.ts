import { useState } from 'react';
import { Tutorial, TutorialStep } from '../constants/tutorials';

export const useTutorial = (tutorial: Tutorial) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const currentStep: TutorialStep = tutorial.steps[currentStepIndex];

  const nextStep = () => {
    setCurrentStepIndex((prevIndex) => {
      if (prevIndex < tutorial.steps.length - 1) {
        return prevIndex + 1;
      }
      return prevIndex;
    });
  };

  const prevStep = () => {
    setCurrentStepIndex((prevIndex) => {
      if (prevIndex > 0) {
        return prevIndex - 1;
      }
      return prevIndex;
    });
  };

  return {
    currentStep,
    currentStepIndex,
    totalSteps: tutorial.steps.length,
    nextStep,
    prevStep,
  };
};