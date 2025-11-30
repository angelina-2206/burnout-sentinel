import { AlertTriangle, Phone, MessageSquare, ExternalLink, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";

interface SupportBannerProps {
  riskLevel: "low" | "medium" | "high";
}

export const SupportBanner = ({ riskLevel }: SupportBannerProps) => {
  const [isVisible, setIsVisible] = useState(true);

  // Only show banner for medium or high risk
  if (riskLevel === "low" || !isVisible) {
    return null;
  }

  const bannerVariants = {
    hidden: { 
      opacity: 0, 
      y: -20
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.4
      }
    },
    exit: { 
      opacity: 0, 
      y: -20,
      transition: {
        duration: 0.3
      }
    }
  };

  const getRiskColor = () => {
    if (riskLevel === "high") return "border-red-500/50 bg-red-500/10";
    return "border-amber-500/50 bg-amber-500/10";
  };

  const getRiskMessage = () => {
    if (riskLevel === "high") {
      return {
        title: "High Burnout Risk Detected",
        description: "Our analysis indicates elevated stress patterns in your schedule. Please consider taking action and accessing support resources."
      };
    }
    return {
      title: "Moderate Stress Patterns Detected",
      description: "Your workload shows signs of increasing stress. Consider reviewing the resources below for prevention strategies."
    };
  };

  const message = getRiskMessage();

  return (
    <AnimatePresence>
      <motion.div
        variants={bannerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="px-6 pt-4"
      >
        <Card className={`relative border-2 ${getRiskColor()} overflow-hidden`}>
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-amber-500 to-red-500" />
          
          <div className="p-4 md:p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-amber-500 animate-pulse" />
                  </div>
                </div>

                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {message.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {message.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-background/50"
                      asChild
                    >
                      <a href="tel:988" className="flex items-center space-x-2">
                        <Phone className="w-4 h-4" />
                        <span>Crisis Line: 988</span>
                      </a>
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-background/50"
                      asChild
                    >
                      <a href="sms:741741?body=HOME" className="flex items-center space-x-2">
                        <MessageSquare className="w-4 h-4" />
                        <span>Text HOME to 741741</span>
                      </a>
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-background/50"
                      asChild
                    >
                      <a 
                        href="https://www.cdc.gov/niosh/topics/stress/default.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2"
                      >
                        <span>CDC Resources</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground italic">
                    This tool is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.
                  </p>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsVisible(false)}
                className="flex-shrink-0 ml-4"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
};
