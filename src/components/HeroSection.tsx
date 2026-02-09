import { motion } from "framer-motion";
import kinderHero from "@/assets/kinder-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden bg-gradient-cream">
      {/* Decorative circles */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 rounded-full bg-kinder-orange/10 blur-2xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-48 h-48 rounded-full bg-kinder-gold/15 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-20"
      >
        <motion.p
          className="text-lg md:text-xl font-body font-semibold text-kinder-orange tracking-widest uppercase mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          🍫 Happy Chocolate Day 🍫
        </motion.p>
        <motion.h1
          className="text-5xl md:text-8xl font-display font-extrabold text-gradient-kinder leading-tight"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
        >
          For You,
          <br />
          <span className="inline-block animate-heartbeat">Babbie</span> 💝
        </motion.h1>

        <motion.p
          className="mt-6 text-lg md:text-2xl font-body text-chocolate-milk max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          You're sweeter than all the chocolate in the world 🧡
        </motion.p>
      </motion.div>

      {/* Kinder Joy Hero Image */}
      <motion.div
        className="mt-8 z-20 relative"
        initial={{ opacity: 0, scale: 0.7, rotateZ: -5 }}
        animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 80 }}
      >
        <div className="relative">
          <img
            src={kinderHero}
            alt="Kinder Joy chocolate"
            className="w-72 md:w-96 rounded-3xl shadow-kinder object-cover"
          />
          <motion.div
            className="absolute -top-4 -right-4 text-4xl"
            animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✨
          </motion.div>
          <motion.div
            className="absolute -bottom-3 -left-3 text-3xl"
            animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.3, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
          >
            💝
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <p className="text-sm font-body text-muted-foreground mb-2">Scroll for surprises</p>
        <div className="w-6 h-10 border-2 border-kinder-orange/40 rounded-full mx-auto flex justify-center">
          <motion.div
            className="w-1.5 h-3 bg-kinder-orange rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
