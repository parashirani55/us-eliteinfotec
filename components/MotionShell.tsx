'use client';

import { ReactNode } from 'react';
import { MotionConfig } from 'motion/react';

export default function MotionShell({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
