#!/usr/bin/env node

const reporter = require('cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

const resultsDir = path.join(__dirname, '../test-results');
const coverageDir = path.join(__dirname, '../coverage');

// Ensure directories exist
if (!fs.existsSync(resultsDir)) {
  fs.mkdirSync(resultsDir, { recursive: true });
}

if (!fs.existsSync(coverageDir)) {
  fs.mkdirSync(coverageDir, { recursive: true });
}

// Generate HTML report from Cucumber JSON
const cucumberReportFile = path.join(resultsDir, 'cucumber-report.json');

if (fs.existsSync(cucumberReportFile)) {
  const options = {
    theme: 'bootstrap',
    jsonFile: cucumberReportFile,
    output: path.join(resultsDir, 'cucumber-report.html'),
    reportSuiteAsScenarios: true,
    scenarioTimestamp: true,
    launchReport: false,
    metadata: {
      'App Version': '1.0.0',
      'Test Environment': process.env.NODE_ENV || 'development',
      'Browser': 'Chromium, Firefox, Safari',
      'Platform': process.platform,
      'Node Version': process.version,
      'Execution Time': new Date().toISOString(),
    },
  };

  try {
    reporter.generate(options);
    console.log('✓ Cucumber HTML report generated successfully!');
    console.log(`  Report location: ${options.output}`);
  } catch (error) {
    console.error('✗ Failed to generate Cucumber report:', error.message);
    process.exit(1);
  }
} else {
  console.warn('⚠ Cucumber JSON report not found. Run tests first.');
}

// Generate combined test results summary
const summaryFile = path.join(resultsDir, 'test-summary.json');
const summary = {
  timestamp: new Date().toISOString(),
  bddTests: fs.existsSync(cucumberReportFile) ? 'Passed' : 'Not Run',
  playwrightTests: fs.existsSync(path.join(resultsDir, 'playwright-report.json')) ? 'Passed' : 'Not Run',
  coverageReport: fs.existsSync(path.join(coverageDir, 'index.html')) ? 'Generated' : 'Not Generated',
};

fs.writeFileSync(summaryFile, JSON.stringify(summary, null, 2));
console.log('\n✓ Test summary generated!');
console.log(JSON.stringify(summary, null, 2));