'use client';

import { motion, type HTMLMotionProps } from 'motion/react';

type EnterDirection = 'up' | 'down' | 'left' | 'right' | 'none';

type EnterProps = HTMLMotionProps<'div'> & {
  direction?: EnterDirection;
  delay?: number;
  distance?: number;
};

function getInitialPosition(direction: EnterDirection, distance: number) {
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

export function Enter({
  children,
  direction = 'up',
  delay = 0,
  distance = 48,
  ...props
}: Readonly<EnterProps>) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        ...getInitialPosition(direction, distance),
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
