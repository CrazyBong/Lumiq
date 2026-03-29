import { Variants } from "framer-motion";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
  }
};

export const formShake: Variants = {
  shake: {
    x: [0, -8, 8, -6, 6, -2, 2, 0],
    transition: { duration: 0.4 }
  }
};

export const formSuccess: Variants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1, opacity: 1,
    transition: { type: 'spring', stiffness: 300, damping: 20 }
  }
};

export const staggerSlow: Variants = {
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
  hidden: {},
};
