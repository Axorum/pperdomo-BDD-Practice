Feature: Login

    Background:
        Given I am on the login page

    Scenario Outline: Wrong credentials are rejected
        When I log in with user "<username>" and password "<password>"
        Then I see the error "<message>"
    
    Examples:
      | username | password             | message                   |
      | tomsmith | wrong                | Your password is invalid! |
      | wrong    | SuperSecretPassword! | Your username is invalid! |
      |          |                      | Your username is invalid! |
