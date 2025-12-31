# Spec: AR Everyday Skill Tutor MVP

## 1. Overview

This document specifies the requirements for the Minimum Viable Product (MVP) of the AR Everyday Skill Tutor. The MVP will focus on delivering the core functionality of the application on the iOS platform, specifically the ability to identify a real-world object and receive an AR-guided tutorial for a basic home repair task.

## 2. Key Features

### 2.1. Object Identification

*   **User Story:** As a user, I want to point my phone at an object and have the application automatically identify it and suggest relevant tutorials.
*   **Functionality:**
    *   The application will use the device's camera to capture a live video feed.
    *   It will employ a pre-trained machine learning model to recognize a limited set of common household objects relevant to basic repairs (e.g., a standard leaky faucet, a light switch).
    *   Upon successful identification, the application will display the name of the object and a button to launch the corresponding tutorial.
*   **Out of Scope for MVP:**
    *   Training custom models on the device.
    *   Identifying a large or unlimited range of objects.
    *   Handling ambiguous or multiple objects in the frame.

### 2.2. Augmented Reality Tutorial Display

*   **User Story:** As a user, I want to receive clear, step-by-step AR instructions overlaid on the real world to guide me through a task.
*   **Functionality:**
    *   When a tutorial is launched, the application will initiate an AR session.
    *   It will display a sequence of 3D virtual guides, such as arrows, highlights, and short text instructions, overlaid onto the identified real-world object.
    *   The AR overlays must accurately track the position and orientation of the real-world object.
    *   Simple UI controls (e.g., "Next," "Previous") will allow the user to navigate through the tutorial steps.
*   **Out of Scope for MVP:**
    *   Complex animations or video instructions within the AR view.
    *   Interactive AR elements that respond to user touch.
    *   Voice commands for navigation.

## 3. Tutorial Content

*   The MVP will include a **single, hardcoded tutorial** to demonstrate the functionality.
*   **Example Tutorial:** "How to Fix a Leaky Compression Faucet."
    *   This will include a few simple steps like "1. Turn off the water supply," "2. Loosen the packing nut," and "3. Replace the packing washer."

## 4. Non-Functional Requirements

*   **Performance:** The user interface must be fast and responsive. The AR experience must be stable and maintain a consistent frame rate on supported iOS devices.
*   **Platform:** The application will be developed for and tested on iOS only.

## 5. Technology Stack Summary

*   **Frontend:** TypeScript, React Native, Expo Go, AR Framework (e.g., ViroReact)
*   **Backend:** Python with FastAPI/Django (for potential future use, not critical for this MVP's core features)
*   **Database:** MongoDB (for potential future use)
*   **Deployment:** Vercel (for web components, if any)
