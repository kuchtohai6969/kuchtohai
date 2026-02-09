import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const surpriseMessages = [
  "You make my heart melt like chocolate! 🍫💕",
  "Every moment with you is sweeter than Kinder Joy! 🥚✨",
  "I miss your smile more than I miss chocolate... and that's saying something! 😄🤎",
  "You're the surprise inside my Kinder egg! 💝🥚",
  "Distance means nothing when someone means everything 🧡",
];

const EggSurprise = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  const handleClick = () => {
    if (isOpen) {
      setMessageIndex((prev) => (prev + 1) % surpriseMessages.length);
      setIsOpen(false);
      setTimeout(() => setIsOpen(true), 400);
    } else {
      setIsOpen(true);
    }
  };

  return (
    <section className="py-24 px-4 bg-gradient-warm relative overflow-hidden">
      <motion.div
        className="text-center max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl font-display font-bold text-secondary mb-4">
          Open Your Surprise 🥚
        </h2>
        <p className="text-lg font-body text-muted-foreground mb-12">
          Tap the egg to unwrap a sweet message!
        </p>

        {/* Interactive Egg */}
        <div className="flex justify-center">
          <motion.button
            onClick={handleClick}
            className="relative w-48 h-64 cursor-pointer focus:outline-none group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Egg shape */}
            <motion.div
              className="absolute inset-0 egg-shape bg-gradient-to-b from-kinder-cream via-white to-kinder-cream shadow-kinder"
              animate={isOpen ? { scale: [1, 1.1, 0.3], opacity: [1, 1, 0] } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Orange band */}
              <div className="absolute top-1/3 left-0 right-0 h-1/3 bg-kinder-orange rounded-lg mx-4 flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-xl tracking-wide">
                  TAP ME!
                </span>
              </div>
              {/* Sparkle on hover */}
              <motion.span
                className="absolute top-4 right-6 text-2xl"
                animate={{ opacity: [0.5, 1, 0.5], rotate: [0, 180, 360] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                ✨
              </motion.span>
            </motion.div>
          </motion.button>
        </div>

        {/* Message reveal */}
        <AnimatePresence mode="wait">
          {isOpen && (
            <motion.div
              key={messageIndex}
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: -20 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="mt-8 p-8 rounded-3xl bg-card shadow-chocolate border border-kinder-gold/30 max-w-lg mx-auto"
            >
              <motion.p
                className="text-2xl md:text-3xl font-display text-secondary leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {surpriseMessages[messageIndex]}
              </motion.p>
              <motion.p
                className="mt-4 text-sm font-body text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Tap the egg again for another surprise! 🎁
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default EggSurprise;
