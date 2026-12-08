import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import { auth } from "../firebase";

export const registerUser = async (email, password) => {
  try {
    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    return result.user;
  } catch (error) {
    throw convertAuthError(error);
  }
};

export const loginUser = async (email, password) => {
  try {
    const result = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    return result.user;
  } catch (error) {
    throw convertAuthError(error);
  }
};

export const logoutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    throw convertAuthError(error);
  }
};

const convertAuthError = (error) => {
  switch (error.code) {
    case "auth/invalid-email":
      return new Error("Please enter a valid email address.");

    case "auth/email-already-in-use":
      return new Error("This email is already registered.");

    case "auth/user-not-found":
      return new Error("No account found with this email.");

    case "auth/wrong-password":
      return new Error("Incorrect password.");

    case "auth/invalid-credential":
      return new Error("Invalid email or password.");

    case "auth/weak-password":
      return new Error("Password must be at least 6 characters.");

    case "auth/network-request-failed":
      return new Error(
        "Network error. Please check your internet connection."
      );

    case "auth/too-many-requests":
      return new Error(
        "Too many attempts. Please try again later."
      );

    default:
      return new Error("Authentication failed. Please try again.");
  }
};