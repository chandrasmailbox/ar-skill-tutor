import React, { useState, useEffect, useRef } from 'react';
import {
  ViroARScene,
  ViroARSceneNavigator,
  Viro3DObject,
  ViroMaterials,
  ViroARPlaneSelector,
  ViroText,
} from '@reactvision/react-viro';
import { StyleSheet, View, Text } from 'react-native';
import { CameraView } from 'expo-camera';
import { useObjectDetection } from '@infinitered/react-native-mlkit-object-detection';

const HelloWorldSceneAR = () => {
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const cameraRef = useRef(null);
  const { startObjectDetection, objects } = useObjectDetection();
  const [detectedObjectName, setDetectedObjectName] = useState('');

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
      });

      if (highestConfidenceObject.labels[0]?.confidence > 0.7) { // Only display if confidence is high
        setDetectedObjectName(highestConfidenceObject.labels[0]?.text);
      } else {
        setDetectedObjectName('');
      }
    } else {
      setDetectedObjectName('');
    }
  }, [objects]);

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
          text={detectedObjectName}
          position={[0, 0.5, -1]}
          scale={[0.5, 0.5, 0.5]}
          style={styles.detectedObjectTextStyle}
        />
      ) : null}
      <ViroARPlaneSelector>
        <Viro3DObject
          source={require('../../assets/models/arrow.obj')}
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
});
