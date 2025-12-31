import React, { useState, useEffect, useRef } from 'react';
import {
  ViroARScene,
  ViroARSceneNavigator,
  Viro3DObject,
  ViroMaterials,
  ViroARPlaneSelector,
  ViroText,
} from '@reactvision/react-viro';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { CameraView } from 'expo-camera';
import { useObjectDetection } from '@infinitered/react-native-mlkit-object-detection';
import { useTutorial } from '../hooks/use-tutorial';
import { FIX_LEAKY_FAUCET_TUTORIAL } from '../constants/tutorials';

const HelloWorldSceneAR = () => {
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const cameraRef = useRef(null);
  const { startObjectDetection, objects } = useObjectDetection();
  const [detectedObjectName, setDetectedObjectName] = useState('');
  const [activeTutorial, setActiveTutorial] = useState(null);

  const { currentStep, currentStepIndex, totalSteps, nextStep, prevStep } = useTutorial(
    activeTutorial || FIX_LEAKY_FAUCET_TUTORIAL // Default to leaky faucet tutorial
  );

  useEffect(() => {
    (async () => {
      const { status } = await CameraView.requestCameraPermissionsAsync();
      setHasCameraPermission(status === 'granted');
    })();
  }, []);

  useEffect(() => {
    if (objects.length > 0) {
      const highestConfidenceObject = objects.reduce((prev, current) => {
        const prevConfidence = prev.labels[0]?.confidence || 0;
        const currentConfidence = current.labels[0]?.confidence || 0;
        return (prevConfidence > currentConfidence) ? prev : current;
      }, { labels: [{ confidence: 0 }] }); // Provide an initial value for reduce

      if (highestConfidenceObject.labels[0]?.confidence > 0.7) {
        const detectedText = highestConfidenceObject.labels[0]?.text;
        setDetectedObjectName(detectedText);
        if (detectedText === 'Faucet') {
          setActiveTutorial(FIX_LEAKY_FAUCET_TUTORIAL);
        } else {
          setActiveTutorial(null); // Clear tutorial if not a faucet
        }
      } else {
        setDetectedObjectName('');
        setActiveTutorial(null);
      }
    } else {
      setDetectedObjectName('');
      setActiveTutorial(null);
    }
  }, [objects]);

  // Find the arrow AR element for the current step
  const arrowARElement = currentStep?.arElements?.find(element => element.type === 'arrow');

  if (!hasCameraPermission) {
    return (
      <View style={styles.container}>
        <Text>No access to camera</Text>
      </View>
    );
  }

  return (
    <ViroARScene>
      <CameraView
        style={StyleSheet.absoluteFill}
        ref={cameraRef}
        onFrame={startObjectDetection}
        facing='back'
      />
      {detectedObjectName ? (
        <ViroText
          text={`Detected: ${detectedObjectName}`}
          position={[0, 0.5, -1]}
          scale={[0.5, 0.5, 0.5]}
          style={styles.detectedObjectTextStyle}
        />
      ) : null}

      {activeTutorial && currentStep ? (
        <>
          <ViroText
            text={`Tutorial: ${activeTutorial.title}`}
            position={[0, 0.3, -1]}
            scale={[0.4, 0.4, 0.4]}
            style={styles.tutorialTitleStyle}
          />
          <ViroText
            text={`Step ${currentStep.step}: ${currentStep.title}`}
            position={[0, 0.1, -1]}
            scale={[0.3, 0.3, 0.3]}
            style={styles.tutorialStepTitleStyle}
          />
          <ViroText
            text={currentStep.description}
            position={[0, -0.1, -1]}
            scale={[0.2, 0.2, 0.2]}
            style={styles.tutorialStepDescriptionStyle}
            maxLines={3}
            width={3}
            height={1}
            textAlign="center"
          />

          <ViroText
            text="Previous"
            position={[-0.5, -0.5, -1]}
            scale={[0.3, 0.3, 0.3]}
            style={styles.navigationButtonStyle}
            onClick={prevStep}
            visible={currentStepIndex > 0}
          />
          <ViroText
            text="Next"
            position={[0.5, -0.5, -1]}
            scale={[0.3, 0.3, 0.3]}
            style={styles.navigationButtonStyle}
            onClick={nextStep}
            visible={currentStepIndex < totalSteps - 1}
          />
        </>
      ) : null}

      {/* Render the 3D arrow based on current step's arElements */}
      {activeTutorial && arrowARElement && (
        <ViroARPlaneSelector>
          <Viro3DObject
            source={require('../../assets/models/arrow.obj')}
            resources={[
              require('../../assets/models/arrow.vrx'),
              require('../../assets/models/arrow_NRM.png'),
              require('../../assets/models/arrow_SPEC.png'),
            ]}
            position={arrowARElement.position}
            scale={arrowARElement.scale}
            rotation={arrowARElement.rotation}
            type="OBJ"
          />
        </ViroARPlaneSelector>
      )}

      {/* Default basketball if no active tutorial or no arrow AR element */}
      {(!activeTutorial || !arrowARElement) && (
        <ViroARPlaneSelector>
          <Viro3DObject
            source={require('../../assets/models/arrow.obj')} // Still using basketball model
            resources={[
              require('../../assets/models/arrow.vrx'),
              require('../../assets/models/arrow_NRM.png'),
              require('../../assets/models/arrow_SPEC.png'),
            ]}
            position={[0, 0, -1]}
            scale={[0.05, 0.05, 0.05]}
            type="OBJ"
          />
        </ViroARPlaneSelector>
      )}
    </ViroARScene>
  );
};

export default function ARViewScreen() {
  return (
    <ViroARSceneNavigator
      autofocus={true}
      initialScene={{
        scene: HelloWorldSceneAR,
      }}
      style={{ flex: 1 }}
    />
  );
}

ViroMaterials.createMaterials({
  arrow: {
    lightingModel: 'PBR',
    diffuseTexture: require('../../assets/models/arrow.jpg'),
    normalTexture: require('../../assets/models/arrow_NRM.png'),
    specularTexture: require('../../assets/models/arrow_SPEC.png'),
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  detectedObjectTextStyle: {
    fontFamily: 'Arial',
    fontSize: 20,
    color: '#ff0000',
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  tutorialTitleStyle: {
    fontFamily: 'Arial',
    fontSize: 25,
    color: '#00ff00',
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  tutorialStepTitleStyle: {
    fontFamily: 'Arial',
    fontSize: 20,
    color: '#00ffff',
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  tutorialStepDescriptionStyle: {
    fontFamily: 'Arial',
    fontSize: 15,
    color: '#ffffff',
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  navigationButtonStyle: {
    fontFamily: 'Arial',
    fontSize: 20,
    color: '#ffff00',
    textAlignVertical: 'center',
    textAlign: 'center',
    backgroundColor: '#333333',
    padding: 0.1, // ViroText does not have padding, using scale for visual effect. This is a placeholder
  },
});