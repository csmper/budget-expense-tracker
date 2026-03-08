Feature: Expense Management
  As a user
  I want to manage my expenses
  So that I can keep track of my spending

  Scenario: User views the expense list
    Given I navigate to the application
    When I navigate to the expense list
    Then I should see the expense list page

  Scenario: User views reports
    Given I navigate to the application
    When I navigate to the reports page
    Then I should see the reports page

  Scenario: User views settings
    Given I navigate to the application
    When I navigate to the settings page
    Then I should see the settings page
