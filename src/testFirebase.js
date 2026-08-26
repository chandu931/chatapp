import { createUserWithEmailAndPassword } from "firebase/auth";
import auth from "./firebase/auth";

const testFirebaseAuth = async () => {
  try {
    const result = await createUserWithEmailAndPassword(
      auth,
      "test@gmail.com",
      "Test@12345"
    );

    console.log("Firebase user created:", result.user);
  } catch (error) {
    console.error("Firebase Auth Error:", error);
  }
};

testFirebaseAuth();