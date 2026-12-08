import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase";

/*
========================================
USER PROFILE
========================================
*/

// Create user profile
export const createUserProfile = async (uid, email) => {
  try {
    const userRef = doc(db, "users", uid);

    await setDoc(userRef, {
      email: email,
      role: "user",
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error creating user profile:", error);
    throw new Error(
      "Unable to create your user profile. Please try again."
    );
  }
};


// Get user profile
export const getUserProfile = async (uid) => {
  try {
    const userRef = doc(db, "users", uid);

    const snapshot = await getDoc(userRef);

    if (!snapshot.exists()) {
      return null;
    }

    return {
      id: snapshot.id,
      ...snapshot.data(),
    };
  } catch (error) {
    console.error("Error getting user profile:", error);
    throw new Error(
      "Unable to load your profile. Please try again."
    );
  }
};


/*
========================================
ENQUIRY
========================================
*/

// Submit enquiry
export const submitEnquiry = async (enquiryData) => {
  try {
    const enquiryRef = await addDoc(
      collection(db, "enquiries"),
      {
        name: enquiryData.name.trim(),
        email: enquiryData.email.trim(),
        phone: enquiryData.phone.trim(),
        course: enquiryData.course,
        message: enquiryData.message
          ? enquiryData.message.trim()
          : "",
        status: "New",
        createdAt: serverTimestamp(),
      }
    );

    return enquiryRef.id;
  } catch (error) {
    console.error("Error submitting enquiry:", error);

    throw new Error(
      "Unable to submit your enquiry. Please try again."
    );
  }
};


// Get all enquiries
// Admin dashboard will use this function
export const getEnquiries = async () => {
  try {
    const enquiriesQuery = query(
      collection(db, "enquiries"),
      orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(enquiriesQuery);

    return snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));
  } catch (error) {
    console.error("Error getting enquiries:", error);

    throw new Error(
      "Unable to load enquiries. Please try again."
    );
  }
};


// Update enquiry status
export const updateEnquiryStatus = async (
  id,
  status
) => {
  try {
    const allowedStatuses = [
      "New",
      "Contacted",
      "In Progress",
      "Completed",
    ];

    if (!allowedStatuses.includes(status)) {
      throw new Error("Invalid enquiry status.");
    }

    const enquiryRef = doc(
      db,
      "enquiries",
      id
    );

    await updateDoc(enquiryRef, {
      status: status,
    });
  } catch (error) {
    console.error(
      "Error updating enquiry status:",
      error
    );

    throw new Error(
      "Unable to update enquiry status. Please try again."
    );
  }
};