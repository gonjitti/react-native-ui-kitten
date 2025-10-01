const { pathsToModuleNameMapper } = require('ts-jest');
const tsConfig = require('./tsconfig');

module.exports = {
  preset: 'react-native',
  cacheDirectory: './dist/jest/cache',
  coverageDirectory: './dist/jest/coverage',
  snapshotResolver: '<rootDir>/jest.config.snapshot.js',
  moduleNameMapper: pathsToModuleNameMapper(tsConfig.compilerOptions.paths, {
    prefix: '<rootDir>/',
  }),
  modulePathIgnorePatterns: [
    '<rootDir>/src/playground/',
    '<rootDir>/src/framework/package.json',
  ],
  testPathIgnorePatterns: [
    '<rootDir>/node_modules',
    '<rootDir>/dist',
    '<rootDir>/docs',
  ],
};
