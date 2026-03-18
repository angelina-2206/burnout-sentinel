import { Brain, Github, BookOpen, HelpCircle, Phone, MessageSquare, AlertCircle, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 10, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
  },
};

export const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="border-t border-slate-800 bg-gradient-to-r from-slate-900 to-slate-900/80 backdrop-blur-md"
    >
      <div className="px-6 py-6 space-y-6">
        {/* Crisis Resources Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bg-rose-900/20 border border-rose-800/30 rounded-xl p-4"
        >
          <div className="flex items-center space-x-2 mb-3">
            <AlertCircle className="w-5 h-5 text-rose-400" />
            <h3 className="font-semibold text-white">Crisis Resources</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            <motion.a
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              href="tel:988"
              className="flex items-center space-x-2 text-white hover:text-blue-400 transition-colors p-2 rounded bg-slate-800/50 border border-slate-700"
            >
              <Phone className="w-4 h-4 text-rose-400" />
              <div>
                <div className="font-semibold">988</div>
                <div className="text-xs text-slate-300">Suicide Prevention</div>
              </div>
            </motion.a>

            <motion.a
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              href="sms:741741?body=HOME"
              className="flex items-center space-x-2 text-white hover:text-blue-400 transition-colors p-2 rounded bg-slate-800/50 border border-slate-700"
            >
              <MessageSquare className="w-4 h-4 text-rose-400" />
              <div>
                <div className="font-semibold">Text HOME</div>
                <div className="text-xs text-slate-300">Crisis Text Line</div>
              </div>
            </motion.a>

            <motion.a
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              href="tel:911"
              className="flex items-center space-x-2 text-white hover:text-blue-400 transition-colors p-2 rounded bg-slate-800/50 border border-slate-700"
            >
              <AlertCircle className="w-4 h-4 text-rose-400" />
              <div>
                <div className="font-semibold">911</div>
                <div className="text-xs text-slate-300">Emergency Services</div>
              </div>
            </motion.a>

            <motion.a
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              href="https://www.mentalhealthamerica.net/find-support-groups"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-white hover:text-blue-400 transition-colors p-2 rounded bg-slate-800/50 border border-slate-700"
            >
              <ExternalLink className="w-4 h-4 text-rose-400" />
              <div>
                <div className="font-semibold">MHA Support</div>
                <div className="text-xs text-slate-300">Find Resources</div>
              </div>
            </motion.a>
          </div>

          <p className="text-xs text-slate-300 mt-3 italic">
            If you or someone you know is in crisis, please contact emergency services immediately. This tool is not a substitute for professional help.
          </p>
        </motion.div>

        <Separator className="bg-slate-800" />

        {/* Professional Resources */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          <h4 className="text-sm font-semibold text-white">Professional Resources</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
            {[
              { label: "OSHA Stress Guide", href: "https://www.osha.gov/workplace-stress" },
              { label: "CDC Workplace Health", href: "https://www.cdc.gov/niosh/topics/stress/default.html" },
              { label: "Mental Health America", href: "https://www.mhanational.org/workplace-mental-health" },
              { label: "SAMHSA", href: "https://www.samhsa.gov/find-help/national-helpline" },
              { label: "APA Stress Resources", href: "https://www.apa.org/topics/stress" },
              { label: "WHO Burnout Guide", href: "https://www.who.int/news-room/questions-and-answers/item/burnout-an-occupational-phenomenon" },
            ].map((resource) => (
              <motion.a
                key={resource.label}
                variants={itemVariants}
                whileHover={{ y: -2 }}
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-blue-400 transition-colors flex items-center space-x-1 p-2 rounded hover:bg-slate-800 border border-slate-800"
              >
                <span>{resource.label}</span>
                <ExternalLink className="w-3 h-3" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <Separator className="bg-slate-800" />

        {/* Original Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          {/* Brand Logo */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20"
            >
              <Brain className="w-4 h-4 text-white" />
            </motion.div>
            <div>
              <span className="text-base font-semibold text-white block">
                Burnout Sentinel
              </span>
              <span className="text-xs text-slate-400">
                Cognitive Load Balancer
              </span>
            </div>
          </motion.div>

          {/* Copyright */}
          <motion.div
            variants={itemVariants}
            className="text-slate-400 text-sm text-center"
          >
            <p className="flex items-center space-x-2 flex-wrap justify-center">
              <span>© 2025 Burnout Sentinel. All rights reserved.</span>
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-blue-400"
              >
                •
              </motion.span>
              <span>Built with ❤️ for better work-life balance</span>
            </p>
          </motion.div>

          {/* Links */}
          <motion.div 
            variants={containerVariants}
            className="flex space-x-6"
          >
            {[
              { icon: Github, label: "GitHub", href: "https://github.com/angelina-2206/burnout-sentinel" },
              { icon: BookOpen, label: "Docs", href: "#" },
              { icon: HelpCircle, label: "Support", href: "#" },
            ].map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                variants={itemVariants}
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ y: 0, scale: 0.95 }}
                className="text-slate-400 hover:text-blue-400 text-sm transition-colors flex items-center space-x-1"
              >
                <link.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{link.label}</span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.footer>
  );
};