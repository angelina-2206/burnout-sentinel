import { Search, Bell, Moon, Info, AlertTriangle, AlertCircle, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Header = () => {
  const [searchFocused, setSearchFocused] = useState(false);
  const [infoDialogOpen, setInfoDialogOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="h-16 border-b border-slate-800 bg-gradient-to-r from-slate-900 to-slate-900/80 backdrop-blur-md sticky top-0 z-40"
    >
      <div className="h-full px-6 flex items-center justify-between">
        {/* Search Bar */}
        <motion.div
          animate={{ width: searchFocused ? 400 : 300 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <motion.input
            type="text"
            placeholder="Search..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            whileFocus={{ scale: 1.02 }}
            className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
          />
        </motion.div>

        {/* Right Actions */}
        <div className="flex items-center space-x-3">
          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setInfoDialogOpen(true)}
            className="relative p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700"
          >
            <Bell className="w-5 h-5 text-slate-300" />
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full"
            />
          </motion.button>

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.05, rotate: 10 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700"
          >
            <Moon className="w-5 h-5 text-slate-300" />
          </motion.button>

          {/* Real-time Clock */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="hidden md:block px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
          >
            <p className="text-sm font-mono text-slate-300">
              {new Date().toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Information Dialog */}
      <Dialog open={infoDialogOpen} onOpenChange={setInfoDialogOpen}>
        <DialogContent className="max-w-2xl bg-slate-900 border border-slate-800">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2 text-2xl text-white">
              <Info className="w-6 h-6 text-blue-400" />
              <span>Cognitive Load Balancer</span>
            </DialogTitle>
            <DialogDescription className="text-base text-slate-300">
              Understanding burnout prevention and risk assessment
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            {/* Purpose Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-2"
            >
              <h3 className="text-lg font-semibold text-white">Purpose</h3>
              <p className="text-slate-300 leading-relaxed">
                The Cognitive Load Balancer is an intelligent analytics platform designed to prevent burnout 
                by monitoring your work patterns, meeting loads, and focus time. It analyzes your calendar 
                data to identify stress patterns and provides actionable insights to maintain a healthy work-life balance.
              </p>
            </motion.div>

            {/* Risk Levels Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-3"
            >
              <h3 className="text-lg font-semibold text-white">Risk Levels</h3>
              
              <div className="space-y-4">
                {/* Low Risk */}
                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-start space-x-3 p-4 rounded-lg bg-emerald-900/20 border border-emerald-800/30"
                >
                  <ShieldAlert className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-emerald-400">Low Risk</h4>
                    <p className="text-sm text-slate-300 mt-1">
                      Healthy work-life balance detected. Meeting load is manageable, 
                      and you have adequate focus time. Continue maintaining current patterns.
                    </p>
                  </div>
                </motion.div>

                {/* Medium Risk */}
                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-start space-x-3 p-4 rounded-lg bg-amber-900/20 border border-amber-800/30"
                >
                  <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-amber-400">Medium Risk</h4>
                    <p className="text-sm text-slate-300 mt-1">
                      Elevated stress indicators detected. Meeting density is increasing, 
                      or focus time is declining. Consider blocking time for deep work and reviewing priorities.
                    </p>
                  </div>
                </motion.div>

                {/* High Risk */}
                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-start space-x-3 p-4 rounded-lg bg-rose-900/20 border border-rose-800/30"
                >
                  <AlertCircle className="w-5 h-5 text-rose-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-rose-400">High Risk</h4>
                    <p className="text-sm text-slate-300 mt-1">
                      Critical burnout indicators detected. Excessive meeting load with minimal focus time. 
                      Immediate action required: reschedule non-essential meetings and prioritize recovery time.
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>
    </motion.header>
  );
};