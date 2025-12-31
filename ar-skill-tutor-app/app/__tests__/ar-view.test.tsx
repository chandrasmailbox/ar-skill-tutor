import React from 'react';
import { render } from '@testing-library/react-native';
import ARViewScreen from '../ar-view';

jest.mock('@reactvision/react-viro', () => {
  const React = require('react');
  const { View } = require('react-native');
  // Mock ViroARSceneNavigator to be a simple View with a testID
  const ViroARSceneNavigator = (props) => <View testID="viro-ar-scene-navigator">{props.initialScene.scene()}</View>;
  const ViroARPlaneSelector = ({ children }) => <View>{children}</View>;
  const Viro3DObject = (props) => <View testID="viro-3d-object" {...props} />;
  const ViroMaterials = {
    createMaterials: jest.fn(),
  };

  return {
    ViroARScene: ({ children }) => <View>{children}</View>,
    ViroARSceneNavigator,
    ViroText: ({ text }) => <View>{text}</View>,
    Viro3DObject,
    ViroMaterials,
    ViroARPlaneSelector,
  };
});

it('should render a Viro3DObject', () => {
  const { getByTestId } = render(<ARViewScreen />);
  expect(getByTestId('viro-3d-object')).toBeTruthy();
});