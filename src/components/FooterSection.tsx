import { motion } from "framer-motion";

const FooterSection = () => {
  return (
    <footer className="py-16 px-4 bg-gradient-chocolate text-center relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10"
      >
        <motion.p
          className="text-5xl md:text-7xl mb-4"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💝
        </motion.p>
        <h3 className="text-3xl md:text-5xl font-display font-bold text-kinder-cream mb-4">
          Happy Chocolate Day, Babbie!
        </h3>
        <p className="font-body text-kinder-cream/70 text-lg max-w-md mx-auto mb-6">
          No chocolate in the world is as sweet as having you in my life.
          Missing you always & forever. 🧡
        </p>
        <p className="font-body text-kinder-cream/40 text-sm">
          Made with 🤎 & 🍫 just for you
        </p>
      </motion.div>
    </footer>
  );
};

export default FooterSection;
