'use client';

import { motion, type HTMLMotionProps } from 'motion/react';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';

type RevealProps = HTMLMotionProps<'div'> & {
  direction?: RevealDirection;
  delay?: number;
  distance?: number;
  once?: boolean;
};

function getInitialPosition(direction: RevealDirection, distance: number) {
  switch (direction) {
    case 'up':
      return { y: distance };
    case 'down':
      return { y: -distance };
    case 'left':
      return { x: distance };
    case 'right':
      return { x: -distance };
    case 'none':
      return {};
  }
}

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  distance = 48,
  once = true,
  ...props
}: Readonly<RevealProps>) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        ...getInitialPosition(direction, distance),
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once,
        amount: 0.25,
      }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
