import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const reasons = [
  { emoji: "😊", text: "Your beautiful smile" },
  { emoji: "🤗", text: "Your warm hugs" },
  { emoji: "😂", text: "Your silly laugh" },
  { emoji: "💬", text: "Our late night talks" },
  { emoji: "🍫", text: "Sharing chocolates together" },
  { emoji: "🌙", text: "Every single moment" },
];

const MissingYouSection = () => {
  return (
    <section className="py-24 px-4 bg-gradient-chocolate relative overflow-hidden">
      {/* Floating hearts background */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-kinder-pink/20"
          style={{ left: `${10 + i * 12}%`, top: `${20 + (i % 3) * 25}%` }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.2, 0.5, 0.2],
            rotate: [0, 10, -10, 0],
          }}
          transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
        >
          <Heart size={20 + i * 4} fill="currentColor" />
        </motion.div>
      ))}

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-kinder-cream mb-3">
            Missing You, Babbie 💭
          </h2>
          <p className="text-lg font-body text-kinder-cream/70 mb-16 max-w-md mx-auto">
            Every day without you feels incomplete. Here's what I miss the most...
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring" }}
              whileHover={{ scale: 1.08, rotate: [-1, 1, 0] }}
              className="p-6 rounded-2xl bg-kinder-cream/10 backdrop-blur-sm border border-kinder-cream/20 cursor-default"
            >
              <motion.span
                className="text-4xl block mb-3"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              >
                {reason.emoji}
              </motion.span>
              <p className="font-body font-semibold text-kinder-cream text-sm md:text-base">
                {reason.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissingYouSection;
