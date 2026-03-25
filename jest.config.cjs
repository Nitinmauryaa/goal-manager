/** @type {import('jest').Config} */
module.exports = {
  projects: [
    {
      displayName: 'js',
      testEnvironment: 'jsdom',
      testMatch: ['<rootDir>/src/tests/js/**/*.test.js'],
      setupFilesAfterEnv: ['<rootDir>/src/tests/setupTests.js'],
      transform: {
        '^.+\\.[jt]sx?$': ['babel-jest', { configFile: './babel.config.cjs' }],
      },
      moduleNameMapper: {
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
        '\\.(gif|ttf|eot|svg|png|jpg|jpeg|webp)$': '<rootDir>/src/tests/__mocks__/fileMock.js',
      },
    },
    {
      displayName: 'ts',
      testEnvironment: 'jsdom',
      testMatch: ['<rootDir>/src/tests/ts/**/*.test.ts?(x)'],
      setupFilesAfterEnv: ['<rootDir>/src/tests/setupTests.ts'],
      transform: {
        '^.+\\.tsx?$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.test.json', babelConfig: true }],
        '^.+\\.[j]sx?$': ['babel-jest', { configFile: './babel.config.cjs' }],
      },
      moduleNameMapper: {
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
        '\\.(gif|ttf|eot|svg|png|jpg|jpeg|webp)$': '<rootDir>/src/tests/__mocks__/fileMock.js',
      },
    },
  ],
  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/main.jsx',
    '!src/tests/**',
  ],
  coverageDirectory: '<rootDir>/coverage',
  coverageReporters: ['text', 'html', 'lcov', 'json-summary'],
  coverageThreshold: {
    global: {
      branches: 90,
      functions: 90,
      lines: 90,
      statements: 90,
    },
  },
};
