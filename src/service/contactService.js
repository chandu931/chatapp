import {
  doc,
  setDoc,
  deleteDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";

import db from "../firebase/firestore";


/*
============================================================
ADD CONTACT
============================================================
*/

export const addContact = async (
  currentUserId,
  contactUserId
) => {
  if (!currentUserId || !contactUserId) {
    throw new Error("User IDs are required.");
  }

  if (currentUserId === contactUserId) {
    throw new Error("You cannot add yourself as a contact.");
  }

  const contactRef = doc(
    db,
    "users",
    currentUserId,
    "contacts",
    contactUserId
  );

  await setDoc(contactRef, {
    contactUid: contactUserId,
    addedAt: serverTimestamp(),
  });
};

/*
============================================================
REMOVE CONTACT
============================================================
*/

export const removeContact = async (
  currentUserId,
  contactUserId
) => {
  const contactRef = doc(
    db,
    "users",
    currentUserId,
    "contacts",
    contactUserId
  );

  await deleteDoc(contactRef);
};


/*
============================================================
CHECK WHETHER USER IS A CONTACT
============================================================
*/

export const isContact = async (
  currentUserId,
  contactUserId
) => {
  const contactRef = doc(
    db,
    "users",
    currentUserId,
    "contacts",
    contactUserId
  );

  const snapshot = await getDoc(contactRef);

  return snapshot.exists();
};