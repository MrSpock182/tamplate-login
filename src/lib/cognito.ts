import {
  CognitoUserPool,
  CognitoUser,
  AuthenticationDetails,
} from 'amazon-cognito-identity-js';

const poolData = {
  UserPoolId: 'us-east-1_KNwyMs7uq',
  ClientId: '4aa11512jl5ea2dhm3gp98retm',
};

const userPool = new CognitoUserPool(poolData);

export function signUp(email: string, password: string): Promise<any> {
  return new Promise((resolve, reject) => {
    userPool.signUp(email, password, [], [], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
}

export function signIn(email: string, password: string): Promise<any> {
  const user = new CognitoUser({
    Username: email,
    Pool: userPool,
  });

  const authDetails = new AuthenticationDetails({
    Username: email,
    Password: password,
  });

  return new Promise((resolve, reject) => {
    user.authenticateUser(authDetails, {
      onSuccess: session => resolve(session),
      onFailure: err => reject(err),
    });
  });
}

export function confirmUser(email: string, code: string): Promise<any> {
  const user = new CognitoUser({
    Username: email,
    Pool: userPool,
  });

  return new Promise((resolve, reject) => {
    user.confirmRegistration(code, true, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
}

export function forgotPassword(email: string): Promise<void> {
  const user = new CognitoUser({
    Username: email,
    Pool: userPool,
  });

  return new Promise((resolve, reject) => {
    user.forgotPassword({
      onSuccess: () => resolve(),
      onFailure: err => reject(err),
    });
  });
}

export function confirmNewPassword(email: string, code: string, newPassword: string): Promise<void> {
  const user = new CognitoUser({
    Username: email,
    Pool: userPool,
  });

  return new Promise((resolve, reject) => {
    user.confirmPassword(code, newPassword, {
      onSuccess: () => resolve(),
      onFailure: err => reject(err),
    });
  });
}