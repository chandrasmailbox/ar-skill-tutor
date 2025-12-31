module.exports = {
  preset: 'jest-expo',
  setupFiles: ['./jest.setup.js'],
  moduleNameMapper: {
    '\\.(obj|vrx|jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>/__mocks__/fileMock.js',
  },
  modulePaths: [
    '<rootDir>',
  ],
  moduleDirectories: [
    'node_modules',
    '.', // This allows resolving modules from the root of the project
  ],
};