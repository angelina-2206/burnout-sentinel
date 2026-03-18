import { motion } from "framer-motion";
import { Brain, Shield, Zap, BarChart3, ArrowRight, MousePointerClick, ShieldCheck, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Landing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-white selection:bg-blue-500/30 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0b1120]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">Burnout Sentinel</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">How it Works</a>
            <Link to="/dashboard">
              <Button variant="outline" className="border-blue-500/30 hover:bg-blue-500/10 text-blue-400 hover:text-blue-300">
                Dashboard
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 bg-[#0b1120]">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] animate-pulse delay-700"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-6 uppercase tracking-wider"
            >
              <Zap className="w-3 h-3" />
              <span>AI-Powered Cognitive Guard</span>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]"
            >
              Master Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 font-extrabold">Cognitive Load</span>, Prevent Burnout
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto"
            >
              Burnout Sentinel analyzes your workload patterns using advanced AI to identify stress risks 
              before they hit. Protect your mental energy and stay productive.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            >
              <Link to="/dashboard">
                <Button size="lg" className="h-14 px-8 bg-blue-600 hover:bg-blue-700 text-white text-lg rounded-2xl shadow-xl shadow-blue-600/20 group transition-all duration-300 transform hover:scale-105">
                  Analyze My Calendar
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="#features">
                <Button size="lg" variant="ghost" className="h-14 px-8 text-slate-300 hover:text-white hover:bg-white/5 text-lg rounded-2xl">
                  Explore Features
                </Button>
              </a>
            </motion.div>
          </motion.div>

          {/* Visualization Placeholder / Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-20 relative px-4"
          >
            <div className="absolute inset-x-0 -top-20 -bottom-20 bg-blue-500/10 blur-[120px] -z-10 rounded-full"></div>
            <div className="glass rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/20 border border-white/10 mx-auto max-w-5xl group transition-all duration-500 hover:border-blue-500/40">
              <img 
                src="/hero.png" 
                alt="Burnout Sentinel Interface" 
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-transparent to-transparent opacity-60 pointer-events-none"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-900/50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Advanced Protection Suite</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Equipped with state-of-the-art tools to keep your cognitive load balanced 
              and your mental health protected.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Shield className="w-8 h-8 text-blue-400" />}
              title="Early Warning System"
              description="AI identifies stress patterns in your calendar before they lead to burnout."
              delay={0}
            />
            <FeatureCard 
              icon={<BarChart3 className="w-8 h-8 text-cyan-400" />}
              title="Cognitive Metrics"
              description="Detailed analysis of focus time vs. meeting load with real-time tracking."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Brain className="w-8 h-8 text-emerald-400" />}
              title="Smart Rescheduling"
              description="Intelligent recommendations on when to take breaks or push back non-essential work."
              delay={0.2}
            />
            <FeatureCard 
              icon={<MousePointerClick className="w-8 h-8 text-amber-400" />}
              title="Instant Reports"
              description="Download comprehensive PDF or JSON reports for your own review or your manager."
              delay={0.3}
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-indigo-400" />}
              title="Privacy Focused"
              description="Your data is processed securely and only used to help you stay balanced."
              delay={0.4}
            />
            <FeatureCard 
              icon={<Heart className="w-8 h-8 text-rose-400" />}
              title="Wellness First"
              description="Built with a deep understanding of psychological safety and cognitive health."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight leading-tight">
                Simple Setup.<br />Powerful Protection.
              </h2>
              <div className="space-y-8">
                <Step 
                  number="01"
                  title="Upload Your Calendar"
                  description="Simply drop your calendar CSV file. We support most major formats."
                />
                <Step 
                  number="02"
                  title="AI Pattern Analysis"
                  description="Our specialized agents scan for back-to-back meetings, fragmentation, and lost focus time."
                />
                <Step 
                  number="03"
                  title="Receive Actionable Insights"
                  description="Get a clear risk assessment and specific steps to reclaim your cognitive capacity."
                />
              </div>
            </div>
            <div className="lg:w-1/2 relative">
               <div className="glass aspect-square rounded-full flex items-center justify-center p-12">
                  <div className="relative w-full h-full">
                    <motion.div 
                      animate={{ 
                        scale: [1, 1.05, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <Brain className="w-48 h-48 text-blue-500/20 blur-xl absolute" />
                      <Brain className="w-40 h-40 text-blue-500" />
                    </motion.div>
                  </div>
               </div>
               {/* Floating elements */}
               <motion.div 
                 animate={{ y: [0, -20, 0] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute top-0 right-0 glass px-6 py-4 rounded-2xl border border-blue-500/20 flex items-center space-x-3"
               >
                 <div className="w-3 h-3 bg-blue-500 rounded-full animate-ping"></div>
                 <span className="text-sm font-semibold">Monitoring Active</span>
               </motion.div>
               <motion.div 
                 animate={{ y: [0, 20, 0] }}
                 transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                 className="absolute bottom-10 left-0 glass px-6 py-4 rounded-2xl border border-rose-500/20 flex items-center space-x-3"
               >
                 <AlertTriangle className="w-5 h-5 text-rose-500" />
                 <span className="text-sm font-semibold text-rose-400">High Load Detected</span>
               </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-6 md:mb-0">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">Burnout Sentinel</span>
          </div>
          
          <div className="text-slate-500 text-sm">
            © 2025 Burnout Sentinel. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6 mt-6 md:mt-0">
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass p-8 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all duration-300 group"
    >
      <div className="mb-6 p-3 rounded-2xl bg-white/5 w-fit group-hover:bg-blue-500/10 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-sm">
        {description}
      </p>
    </motion.div>
  );
}

function Step({ number, title, description }) {
  return (
    <div className="flex space-x-6">
      <div className="text-3xl font-black text-white/10">{number}</div>
      <div className="space-y-1 pt-2">
        <h4 className="text-xl font-bold">{title}</h4>
        <p className="text-slate-400 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function AlertTriangle(props) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}
