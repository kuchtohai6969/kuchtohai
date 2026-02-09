import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";

const chocolateEmojis = ["🍫", "🍬", "🍩", "🧁", "🍪", "🎂", "🤎", "💝"];

interface Choco {
  id: number;
  emoji: string;
  x: number;
  size: number;
}

const ChocolateRain = () => {
  const [chocolates, setChocolates] = useState<Choco[]>([]);
  const [counter, setCounter] = useState(0);

  const triggerRain = useCallback(() => {
    const newChocos: Choco[] = Array.from({ length: 30 }, (_, i) => ({
      id: counter + i,
      emoji: chocolateEmojis[Math.floor(Math.random() * chocolateEmojis.length)],
      x: Math.random() * 100,
      size: 20 + Math.random() * 30,
    }));
    setChocolates((prev) => [...prev, ...newChocos]);
    setCounter((c) => c + 30);

    setTimeout(() => {
      setChocolates((prev) => prev.filter((c) => !newChocos.find((n) => n.id === c.id)));
    }, 4000);
  }, [counter]);

  return (
    <section className="py-24 px-4 bg-gradient-cream relative overflow-hidden">
      <div className="text-center max-w-2xl mx-auto relative z-20">
        <motion.h2
          className="text-4xl md:text-6xl font-display font-bold text-secondary mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Make It Rain! 🌧️🍫
        </motion.h2>

        <motion.button
          onClick={triggerRain}
          className="px-10 py-5 text-xl font-display font-bold text-primary-foreground bg-kinder-orange rounded-full shadow-kinder hover:brightness-110 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
        >
          Chocolate Rain! 🍫
        </motion.button>
      </div>

      {/* Rain overlay */}
      <AnimatePresence>
        {chocolates.map((choco) => (
          <motion.div
            key={choco.id}
            className="fixed pointer-events-none z-50"
            style={{ left: `${choco.x}%`, fontSize: choco.size }}
            initial={{ top: "-5%", opacity: 1, rotate: 0 }}
            animate={{ top: "105%", opacity: [1, 1, 0], rotate: 360 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 + Math.random() * 2, ease: "easeIn" }}
          >
            {choco.emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </section>
  );
};

export default ChocolateRain;
