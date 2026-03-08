module.exports = {
  default: {
    require: ['e2e/features/step_definitions/**/*.ts'],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'json:test-results/cucumber-report.json',
      'html:test-results/cucumber-report.html',
      'junit:test-results/cucumber-junit.xml',
    ],
    formatOptions: {
      snippetInterface: 'async-await',
    },
    strict: true,
    dryRun: false,
    failFast: false,
    stepDefinitionOptions: {
      timeout: 30000, // 30 seconds timeout for long-running steps
    },
  },
};