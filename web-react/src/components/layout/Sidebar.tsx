import { Brain, LayoutDashboard, LineChart, Lightbulb, Settings, ChevronLeft, Play, Upload } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import useAnalysis from "@/hooks/useAnalysis";

const navigationItems = [
  {
    icon: LayoutDashboard,
    label: "Overview",
    path: "/dashboard",
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    icon: LineChart,
    label: "Analytics",
    path: "/analytics",
    gradient: "from-emerald-600 to-green-500",
  },
  {
    icon: Lightbulb,
    label: "AI Insights",
    path: "/insights",
    gradient: "from-amber-600 to-yellow-500",
  },
  {
    icon: Settings,
    label: "Settings",
    path: "/settings",
    gradient: "from-slate-600 to-slate-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: { 
    x: 0, 
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
    },
  },
};

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selectedDataset, setSelectedDataset] = useState("sample");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { runAnalysis, loading } = useAnalysis();

  const handleRunAnalysis = async () => {
    try {
      // Show loading state immediately
      await new Promise(resolve => setTimeout(resolve, 100));
      await runAnalysis(selectedDataset);
    } catch (error) {
      console.error("Analysis failed:", error);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        // When a file is uploaded, we'll use the "upload" dataset choice
        await runAnalysis("upload", file);
      } catch (error) {
        console.error("File upload failed:", error);
      }
    } else {
      // If no file is selected, still run analysis with "upload" to use november dataset
      try {
        await runAnalysis("upload");
      } catch (error) {
        console.error("Analysis failed:", error);
      }
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0, width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, type: "spring", stiffness: 100 }}
      className={cn(
        "bg-gradient-to-b from-slate-900 to-slate-950 border-r border-slate-800 flex flex-col relative",
        "transition-all duration-300"
      )}
    >
      {/* Logo & Brand */}
      <motion.div
        className="p-6 border-b border-slate-800"
        layout
      >
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3"
            animate={{ justifyContent: isCollapsed ? "center" : "flex-start" }}
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20"
            >
              <Brain className="w-6 h-6 text-white" />
            </motion.div>
            
            <AnimatePresence>
              {!isCollapsed && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="overflow-hidden"
                >
                  <h1 className="text-lg font-semibold text-white">
                    Burnout Sentinel
                  </h1>
                  <p className="text-xs text-slate-400">
                    Cognitive Load Balancer
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.div>

      {/* Collapse Toggle */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 bg-slate-800 border border-slate-700 rounded-full p-1 shadow-lg hover:shadow-blue-500/20 transition-all"
      >
        <ChevronLeft 
          className={cn(
            "w-4 h-4 text-slate-300 transition-transform duration-300",
            isCollapsed && "rotate-180"
          )}
        />
      </motion.button>

      {/* Dataset Selection - Moved Up */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="px-4 pt-4 border-b border-slate-800 pb-4"
          >
            <h3 className="text-sm font-semibold text-white mb-3">
              Dataset Selection
            </h3>
            
            <RadioGroup value={selectedDataset} onValueChange={setSelectedDataset} className="space-y-3">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="sample" id="sample" className="border-slate-600 text-blue-500" />
                <Label htmlFor="sample" className="text-sm text-slate-200 cursor-pointer">
                  Sample Data
                </Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="october_2025" id="october" className="border-slate-600 text-blue-500" />
                <Label htmlFor="october" className="text-sm text-slate-200 cursor-pointer">
                  October 2025 Data
                  <span className="text-xs text-slate-400 block">(Large dataset, may take 1-2 min)</span>
                </Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="upload" id="upload" className="border-slate-600 text-blue-500" />
                <Label htmlFor="upload" className="text-sm text-slate-200 cursor-pointer">
                  Upload CSV
                  <span className="text-xs text-slate-400 block">(Upload your own data)</span>
                </Label>
              </div>
            </RadioGroup>

            {/* Hidden file input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".csv"
              className="hidden"
            />

            <div className="grid grid-cols-2 gap-2 mt-4">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/20"
                  onClick={handleRunAnalysis}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      {selectedDataset === 'october_2025' ? 'Analyzing...' : 'Analyzing...'}
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Run
                    </>
                  )}
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  className="w-full bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 text-white shadow-lg shadow-slate-500/20"
                  onClick={triggerFileInput}
                  disabled={loading}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </Button>
              </motion.div>
            </div>
            
            <p className="text-xs text-slate-400 text-center mt-2">
              Select dataset or upload your own CSV
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <motion.nav
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex-1 p-4 space-y-2"
      >
        {navigationItems.map((item) => (
          <motion.div
            key={item.path}
            variants={itemVariants}
          >
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-xl",
                "transition-all duration-200",
                "hover:bg-slate-800 group relative overflow-hidden border border-slate-800"
              )}
              activeClassName="bg-slate-800 text-white font-medium shadow-lg shadow-blue-500/10"
            >
              {({ isActive }) => (
                <>
                  {/* Gradient Background on Active */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className={cn(
                        "absolute inset-0 bg-gradient-to-r opacity-20",
                        item.gradient
                      )}
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative z-10"
                  >
                    <item.icon className={cn(
                      "w-5 h-5",
                      isActive ? "text-white" : "text-slate-400 group-hover:text-white"
                    )} />
                  </motion.div>
                  
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className={cn(
                          "relative z-10 text-sm",
                          isActive ? "text-white" : "text-slate-400 group-hover:text-white"
                        )}
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </>
              )}
            </NavLink>
          </motion.div>
        ))}
      </motion.nav>

      {/* User Section */}
      <motion.div
        className="p-4 border-t border-slate-800"
        layout
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          className={cn(
            "flex items-center space-x-3 p-3 rounded-xl",
            "bg-slate-800 cursor-pointer transition-colors border border-slate-700",
            "hover:bg-slate-700"
          )}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-sm font-semibold">
            JD
          </div>
          
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden"
              >
                <p className="text-sm font-medium text-white">John Doe</p>
                <p className="text-xs text-slate-400">john@company.com</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.aside>
  );
};