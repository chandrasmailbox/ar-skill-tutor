jest.mock('react-native/Libraries/Image/resolveAssetSource', () => {
  return () => ({ uri: 'test-file-stub' });
});
