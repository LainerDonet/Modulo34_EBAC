// jest.config.js
module.exports = {
  // Entorno de pruebas
  testEnvironment: 'jsdom',

  // Archivos de configuración
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],

  // Patrones de archivos de prueba
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.{js,jsx}',
    '<rootDir>/src/**/?(*.)(test|spec).{js,jsx}'
  ],

  // Archivos a ignorar
  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/build/'
  ],

  // Transformaciones de archivos
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
    '^.+\\.css$': 'jest-transform-stub',
    '^(?!.*\\.(js|jsx|css|json)$)': 'jest-transform-stub'
  },

  // Módulos que no necesitan transformación
  transformIgnorePatterns: [
    'node_modules/(?!(axios|other-es6-module)/)'
  ],

  // Mapeo de módulos para archivos estáticos
  moduleNameMapping: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|webp|svg)$': 'jest-transform-stub'
  },

  // Configuración de coverage
  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/index.js',
    '!src/reportWebVitals.js',
    '!src/setupTests.js',
    '!src/**/*.test.{js,jsx}',
    '!src/**/*.spec.{js,jsx}',
    '!src/styles/**/*', // Excluir archivos de estilos
    '!src/**/*.styles.js' // Excluir styled-components
  ],

  // Umbrales de coverage (mínimo 80%)
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  },

  // Reportes de coverage
  coverageReporters: [
    'text',
    'lcov',
    'html',
    'json-summary'
  ],

  // Directorio de reportes de coverage
  coverageDirectory: 'coverage',

  // Configuración adicional para styled-components
  moduleFileExtensions: [
    'js',
    'jsx',
    'json'
  ],

  // Variables de entorno para pruebas
  testEnvironmentOptions: {
    url: 'http://localhost:3000'
  },

  // Configuración para verbose output
  verbose: true,

  // Configuración para mostrar warnings
  clearMocks: true,

  // Timeout para pruebas asíncronas
  testTimeout: 10000,

  // Configuración para manejar archivos de imágenes estáticas
  globals: {
    'ts-jest': {
      isolatedModules: true
    }
  }
};