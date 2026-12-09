Feature: Login

Scenario: Wrong password is rejected
    Given I am on the login page
    When I log in with user "tomsmith" and password "wrong"
    Then I see the error "Your password is invalid!"