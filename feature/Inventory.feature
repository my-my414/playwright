Feature: Inventory Page
    Scenario: Verify Inventory Item Count for Different Users
        Given User is on login page
        When User logs in With "<Usernamevalue>" and "<Passwordvalue>" and clicks on login button
        Then User should see "<result>"
        And Inventory item count should be "<count>"


        Examples:
            | Usernamevalue   | Passwordvalue | result        | count |
            | standard_user   | secret_sauce  | InventoryPage | 6     |
            | locked_out_user | secret_sauce  | errormessage  | 0     |
            | problem_user    | secret_sauce  | errormessage  | 6     |
