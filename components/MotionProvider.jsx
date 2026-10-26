"use client";

import { MotionConfig } from "framer-motion";

/**
 * With `reducedMotion="user"`, visitors who prefer reduced motion get the
 * opacity fade only, with no movement. Branching on `useReducedMotion` in
 * individual components instead leaves server-rendered content stuck at
 * opacity 0 for those visitors.
 */
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
