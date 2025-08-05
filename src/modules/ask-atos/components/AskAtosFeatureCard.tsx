import { motion } from "framer-motion";
import { TrendingUp, BarChart3, PieChart, DollarSign } from "lucide-react";

export default function AskAtosFeatureCard() {
  const features = [
    {
      icon: TrendingUp,
      title: "FinChoice",
      description: "Smart guide for financial decisions",
      color: "red",
    },
    {
      icon: BarChart3,
      title: "Market Analysis",
      description: "Real-time market insights",
      color: "blue",
    },
    {
      icon: PieChart,
      title: "Portfolio Review",
      description: "Comprehensive portfolio analysis",
      color: "green",
    },
    {
      icon: DollarSign,
      title: "Budget Planning",
      description: "Personalized budget strategies",
      color: "purple",
    },
  ];

  const colorVariants = {
    red: "bg-red-500/20 text-red-400",
    blue: "bg-blue-500/20 text-blue-400",
    green: "bg-green-500/20 text-green-400",
    purple: "bg-purple-500/20 text-purple-400",
  };

  return (
    <motion.div
      className="flex flex-wrap justify-center gap-4 mb-12"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, staggerChildren: 0.1 }}
    >
      {features.map((feature, index) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: index * 0.1,
            duration: 0.5,
            type: "spring",
            stiffness: 100,
          }}
          whileHover={{
            scale: 1.05,
            y: -5,
            transition: { duration: 0.2 },
          }}
          className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 w-64 cursor-pointer group"
        >
          <div className="flex items-center space-x-3 mb-3">
            <motion.div
              className={`w-10 h-10 ${
                colorVariants[
                  feature.color as keyof typeof colorVariants
                ].split(" ")[0]
              } rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <feature.icon
                className={`w-5 h-5 ${
                  colorVariants[
                    feature.color as keyof typeof colorVariants
                  ].split(" ")[1]
                }`}
              />
            </motion.div>
            <div>
              <h3 className="text-white font-semibold group-hover:text-blue-300 transition-colors duration-200">
                {feature.title}
              </h3>
              <p className="text-white/60 text-sm group-hover:text-white/80 transition-colors duration-200">
                {feature.description}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
