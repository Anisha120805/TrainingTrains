rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /enquiries/{enquiryId} {

      // Anyone can submit an enquiry
      allow create: if true;

      // Only logged-in users can read enquiries
      allow read: if request.auth != null;

      // Only logged-in users can update/delete
      allow update, delete: if request.auth != null;
    }
  }
}