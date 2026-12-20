"use client";

import { useEffect } from "react";
import { initScrollAnimations } from "../../utils/scrollAnimations";

export default function ScrollAnimations() {
  useEffect(() => {
    const observer = initScrollAnimations();

    return () => {
      observer?.disconnect();
    };
  }, []);

  return null;
}
