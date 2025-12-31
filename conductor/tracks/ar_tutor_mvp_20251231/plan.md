# Plan: AR Everyday Skill Tutor MVP

This plan outlines the development tasks for the Minimum Viable Product (MVP) of the AR Everyday Skill Tutor.

---

## Phase 1: Project Setup and Basic UI [checkpoint: 2107425]

- [x] Task: Initialize React Native project using Expo Go.
- [x] Task: Set up basic project structure (screens, components, navigation).
- [x] Task: Create a placeholder main screen with a "Start AR" button.
- [x] Task: Create a placeholder for the AR view screen.
- [x] Task: Conductor - User Manual Verification 'Phase 1: Project Setup and Basic UI' (Protocol in workflow.md)

---

## Phase 2: Core AR Functionality [checkpoint: c48838f]

- [x] Task: Integrate an AR framework (e.g., ViroReact) into the Expo project.
- [x] Task: Implement basic AR scene rendering.
- [x] Task: Create a simple 3D model for an arrow or highlight to be used in the tutorial.
- [x] Task: Implement logic to place and orient the 3D model in the AR scene relative to a detected surface.
- [x] Task: Conductor - User Manual Verification 'Phase 2: Core AR Functionality' (Protocol in workflow.md)

---

## Phase 3: Object Identification [checkpoint: 76ee4cd]

- [x] Task: Research and select a lightweight, pre-trained CoreML model for identifying a small set of household objects.
- [x] Task: Integrate the CoreML model into the React Native application.
- [x] Task: Implement camera feed processing to pass frames to the model for inference.
- [x] Task: Implement logic to display the identified object's name on the screen when confidence is high.
- [x] Task: Conductor - User Manual Verification 'Phase 3: Object Identification' (Protocol in workflow.md)

---

## Phase 4: Tutorial Logic and Display [checkpoint: 9ddbb36]

- [x] Task: Hardcode the steps for a single tutorial (e.g., "Fix a leaky faucet").
- [x] Task: Implement a state machine or simple logic to manage the current step of the tutorial.
- [x] Task: Link the object identification result to trigger the start of the correct tutorial.
- [x] Task: Implement UI buttons ("Next", "Previous") to allow the user to navigate through the tutorial steps.
- [x] Task: Implement logic to display the corresponding AR overlay (the 3D arrow/highlight) at the correct position for each step.
- [x] Task: Conductor - User Manual Verification 'Phase 4: Tutorial Logic and Display' (Protocol in workflow.md)
