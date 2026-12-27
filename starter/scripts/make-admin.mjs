import { app } from "./_app.mjs";
import { getAuth } from "firebase-admin/auth";

const email = process.argv[2];
if (!email) throw new Error("Usage: make-admin.mjs you@example.com");
const auth = getAuth(app);
const user = await auth.getUserByEmail(email);
await auth.setCustomUserClaims(user.uid, { admin: true });
console.log("Admin added:", email, "(log in again to apply)");
