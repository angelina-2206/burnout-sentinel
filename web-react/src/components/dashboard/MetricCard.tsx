import { ReactNode } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    isPositive: boolean;
  };
  icon: LucideIcon;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  subtitle?: string;
}

const variantStyles = {
  default: {
    gradient: "from-slate-800 to-slate-900",
    iconBg: "from-blue-500 to-cyan-400",
    iconColor: "text-white",
    shadow: "shadow-blue-500/20",
    border: "border-slate-700",
  },
  success: {
    gradient: "from-emerald-900/30 to-slate-900",
    iconBg: "from-emerald-500 to-emerald-400",
    iconColor: "text-white",
    shadow: "shadow-emerald-500/20",
    border: "border-emerald-800/50",
  },
  warning: {
    gradient: "from-amber-900/30 to-slate-900",
    iconBg: "from-amber-500 to-amber-400",
    iconColor: "text-white",
    shadow: "shadow-amber-500/20",
    border: "border-amber-800/50",
  },
  danger: {
    gradient: "from-rose-900/30 to-slate-900",
    iconBg: "from-rose-500 to-rose-400",
    iconColor: "text-white",
    shadow: "shadow-rose-500/20",
    border: "border-rose-800/50",
  },
  info: {
    gradient: "from-blue-900/30 to-slate-900",
    iconBg: "from-blue-500 to-cyan-400",
    iconColor: "text-white",
    shadow: "shadow-blue-500/20",
    border: "border-blue-800/50",
  },
};

export const MetricCard = ({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  variant = 'default',
  subtitle 
}: MetricCardProps) => {
  const [displayValue, setDisplayValue] = useState(0);
  const controls = useAnimationControls();
  const styles = variantStyles[variant];
  
  // Animate number counting
  useEffect(() => {
    if (typeof value === 'number') {
      const duration = 1500;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(current));
        }
      }, duration / steps);
      
      return () => clearInterval(timer);
    } else {
      setDisplayValue(value as any);
    }
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotateX: -10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      whileHover={{ 
        y: -10, 
        scale: 1.03,
        rotateX: 5,
        transition: { duration: 0.3 }
      }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border",
        "bg-gradient-to-br p-6 group cursor-pointer",
        styles.gradient,
        styles.border
      )}
      style={{
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
    >
      {/* Subtle glow effect */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.6 }}
        transition={{ duration: 0.3 }}
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-0",
          styles.iconBg
        )}
        style={{
          filter: "blur(20px)",
        }}
      />

      <div className="relative z-10 flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-300 mb-2">
            {title}
          </p>
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="text-3xl font-bold text-white mb-1"
          >
            {typeof value === 'number' ? displayValue : value}
          </motion.div>

          {subtitle && (
            <p className="text-xs text-slate-400">
              {subtitle}
            </p>
          )}

          {change && (
            <motion.div
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className={cn(
                "flex items-center space-x-1 text-xs font-medium mt-2",
                change.isPositive ? "text-emerald-400" : "text-rose-400"
              )}
            >
              <span>{change.isPositive ? '↑' : '↓'}</span>
              <span>{Math.abs(change.value)}%</span>
              <span className="text-slate-400">vs last week</span>
            </motion.div>
          )}
        </div>

        {/* Animated Icon */}
        <motion.div
          whileHover={{ 
            scale: 1.15, 
            rotate: 15,
          }}
          whileTap={{ scale: 0.9 }}
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={cn(
            "w-14 h-14 rounded-xl flex items-center justify-center",
            "bg-gradient-to-br shadow-lg",
            styles.iconBg,
            styles.shadow,
            "group-hover:shadow-xl transition-all"
          )}
        >
          <Icon className={cn("w-6 h-6", styles.iconColor)} />
        </motion.div>
      </div>

      {/* Pulse Animation */}
      <motion.div
        animate={{
          scale: [1, 1.8, 1],
          opacity: [0.3, 0, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={cn(
          "absolute -bottom-8 -right-8 w-32 h-32 rounded-full",
          "bg-gradient-to-br blur-xl",
          styles.iconBg
        )}
      />
    </motion.div>
  );
};