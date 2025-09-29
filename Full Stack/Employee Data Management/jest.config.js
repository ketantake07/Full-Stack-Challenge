module.exports = {
  testEnvironment: 'node',
  collectCoverageFrom: [
    'server.js',
    '!node_modules/**'
  ],
  testMatch: [
    '**/*.test.js'
  ]
};