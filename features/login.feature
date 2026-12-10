@main
Feature: Login

  Background:
    Given I am on the login page

  @smoke
  Scenario Outline: Wrong credentials are rejected
    When I log in with user "<username>" and password "<password>"
    Then I see the error "<message>"

    @developEnv
    Examples:
      | username | password             | message                   |
      | tomsmith | wrong                | Your password is invalid! |
      | wrong    | SuperSecretPassword! | Your username is invalid! |
      |          |                      | Your username is invalid! |

    @qaEnv
    Examples:
      | username | password             | message                   |
      | tomsmith |             12345678 | Your password is invalid! |
      | noname   | SuperSecretPassword! | Your username is invalid! |
      |          |                      | Your username is invalid! |
      | niname   |             12345678 | Your username is invalid! |

  @negative
  Scenario Outline: Wrong credentials are rejected
    When I log in with a <userType> user
    Then I see the error "<message>"

    Examples:
      | userType | message                   |
      | invalid  | Your username is invalid! |
      | valid    | You logged into a secure area! |
