Feature: Budget Expense Tracker Routes
  As a user
  I want to navigate to all application routes
  So that I can access all features of the application

  Scenario: User navigates to dashboard via root path
    Given I navigate to the application at path "/"
    Then I should be on the dashboard page

  Scenario: User navigates to dashboard via /dashboard path
    Given I navigate to the application at path "/dashboard"
    Then I should be on the dashboard page

  Scenario: User navigates to categories page
    Given I navigate to the application at path "/categories"
    Then I should be on the budget categories page

  Scenario: User navigates to expenses page
    Given I navigate to the application at path "/expenses"
    Then I should be on the expense list page

  Scenario: User navigates to reports page
    Given I navigate to the application at path "/reports"
    Then I should be on the reports page

  Scenario: User navigates to notifications page
    Given I navigate to the application at path "/notifications"
    Then I should be on the notifications page

  Scenario: User navigates to settings page
    Given I navigate to the application at path "/settings"
    Then I should be on the settings page

  Scenario: User navigates to blackhole page
    Given I navigate to the application at path "/blackhole"
    Then I should be on the black hole page

  Scenario: User can navigate between multiple pages
    Given I navigate to the application
    When I click on the "Expenses" navigation link
    Then I should be on the expense list page
    When I click on the "Categories" navigation link
    Then I should be on the budget categories page
    When I click on the "Reports" navigation link
    Then I should be on the reports page
    When I click on the "Dashboard" navigation link
    Then I should be on the dashboard page
