resource "aws_cognito_user_pool" "travel_memories_user_pool" {
  name = "travel-memories-user-pool"

  username_attributes      = ["email"]
  auto_verified_attributes = ["email"]

  schema {
    attribute_data_type = "String"
    name                = "email"
    required            = true
    mutable             = true
  }

  schema {
    attribute_data_type      = "String"
    name                     = "nickname"
    required                 = true
    mutable                  = true

    string_attribute_constraints {
      min_length = 2
      max_length = 30
    }
  }
}

resource "aws_cognito_user_pool_client" "client" {
  name         = "angular-app-client"
  user_pool_id = aws_cognito_user_pool.travel_memories_user_pool.id

  generate_secret     = false
  explicit_auth_flows = [
    "ALLOW_USER_PASSWORD_AUTH",
    "ALLOW_REFRESH_TOKEN_AUTH",
    "ALLOW_USER_SRP_AUTH"
  ]
}
