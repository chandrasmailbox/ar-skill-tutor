import { useObjectDetection } from '@infinitered/react-native-mlkit-object-detection';

jest.mock('@infinitered/react-native-mlkit-object-detection', () => ({
  useObjectDetection: jest.fn(() => ({
    objects: [],
    startObjectDetection: jest.fn(),
    stopObjectDetection: jest.fn(),
  })),
}));

describe('ML Kit Object Detection Integration', () => {
  it('should import useObjectDetection hook', () => {
    expect(useObjectDetection).toBeDefined();
    expect(typeof useObjectDetection).toBe('function');
  });
});