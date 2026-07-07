Feature: Ecommerce Application

    Scenario: Verify the order details in the order history after placing an order
    Given "userName" and "passWord" credentials to login to the application
    When Add "adidas original" product to the cart
    Then proceed to checkout the product
    When fill the checkout details
    Then place the order and verify the order confirmation
    Then verified the Order details in the order history
    When click the view option to view the order details
    Then verify the order details in the order history