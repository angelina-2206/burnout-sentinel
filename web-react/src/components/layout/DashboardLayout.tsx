import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SupportBanner } from "./SupportBanner";
import { motion } from "framer-motion";

interface DashboardLayoutProps {
  children: ReactNode;
  riskLevel?: "low" | "medium" | "high";
}

export const DashboardLayout = ({ children, riskLevel = "low" }: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen bg-background flex w-full">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        <Header />
        
        <SupportBanner riskLevel={riskLevel} />
        
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex-1 p-6 md:p-8 overflow-auto"
        >
          {children}
        </motion.main>
        
        <Footer />
      </div>
    </div>
  );
};
