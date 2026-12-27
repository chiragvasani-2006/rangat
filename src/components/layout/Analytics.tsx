"use client";
import { useEffect } from "react";
import { getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import "@/lib/firebase/client";

export default function Analytics() {
  useEffect(() => {
    isSupported().then((ok) => {
      if (ok) getAnalytics(getApp());
    });
  }, []);
  return null;
}
