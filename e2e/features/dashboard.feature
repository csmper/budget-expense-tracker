Feature: Budget Expense Tracker Dashboard
  As a user
  I want to view my expense dashboard
  So that I can track my budget and expenses

  Scenario: User views the dashboard
    Given I navigate to the application
    When I wait for the dashboard to load
    Then I should see the dashboard page

  Scenario: User navigates to expense list
    Given I navigate to the application
    When I click on the "Expenses" navigation link
    Then I should be on the expense list page

  Scenario: User navigates to budget categories
    Given I navigate to the application
    When I click on the "Categories" navigation link
