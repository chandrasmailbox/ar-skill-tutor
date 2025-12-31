import React from 'react';
import {
  ViroARScene,
  ViroARSceneNavigator,
  Viro3DObject,
  ViroMaterials,
  ViroARPlaneSelector,
} from '@reactvision/react-viro';
import { StyleSheet } from 'react-native';

const HelloWorldSceneAR = () => {
  return (
    <ViroARScene>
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
