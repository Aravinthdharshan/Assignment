const path = require('path');

exports.config = {
  directConnect: true,
  framework: 'custom',
  frameworkPath: require.resolve('protractor-cucumber-framework'),

  specs: [
    './e2e/features/*.feature'   
  ],

  cucumberOpts: {
    require: [
      './e2e/steps/*.steps.ts'   
    ],
    format: ['progress', 'json:./reports/results.json'],
    strict: true,
    tags: '@smoke or @regression'
  },

 
  capabilities: {
    browserName: 'MicrosoftEdge',
    'ms:edgeOptions': {
      args: ['--no-sandbox', '--disable-gpu']
    }
  },

  onPrepare: () => {
    require('ts-node').register({
      project: path.join(__dirname, './tsconfig.json')
    });
  }
};
