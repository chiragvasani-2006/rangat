import { app } from "./_app.mjs";
import { getFirestore } from "firebase-admin/firestore";

const ref = getFirestore(app).collection("_health").doc("test");
await ref.set({ at: new Date() });
console.log("Server write:", (await ref.get()).exists ? "OK" : "FAILED");
await ref.delete();

const { NEXT_PUBLIC_FIREBASE_PROJECT_ID: id, NEXT_PUBLIC_FIREBASE_API_KEY: key } = process.env;
const res = await fetch(`https://firestore.googleapis.com/v1/projects/${id}/databases/(default)/documents/orders?key=${key}`);
console.log("Public access blocked:", res.status === 403 ? "OK" : `CHECK RULES (status ${res.status})`);
