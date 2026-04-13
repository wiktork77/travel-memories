import {environment} from "./src/environments/environment";

export const amplifyConfig = {
  Auth: {
    Cognito: {
      userPoolId: environment.cognito.userPoolId,
      userPoolClientId: environment.cognito.userPoolClientId
    }
  }
};
