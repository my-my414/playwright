Feature: login functionality 
@validlogin
Scenario: login with valid credentials
Given User is on login page
When User enters valid username and valid password 
And click on login button
Then user should be logged in


Feature: login functionality 
@invalidlogin
Scenario: login with invalid credentials
Given User is on login page
When User enters valid username and valid password 
And click on login button
Then user should be logged in

Feature: login functionality 
@validandinvalidlogin
Scenario: login with valid and invalid credentials
Given User is on login page
When User enters valid username and valid password 
And click on login button
Then user should be logged in