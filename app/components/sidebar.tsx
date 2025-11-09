"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Calendar,
  Hash,
  FolderOpen,
  Share2,
  FileText,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { Separator } from "@radix-ui/react-select";
import { cn } from "../lib/util";
import { Button } from "./ui/button";

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "planner", label: "Planner", icon: Calendar },
  { id: "hashtag", label: "Hashtag Manager", icon: Hash },
  { id: "media", label: "Media Library", icon: FolderOpen },
  { id: "socials", label: "Socials", icon: Share2 },
  { id: "posts", label: "Posts", icon: FileText },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

export function Sidebar({
  activeSection,
  onSectionChange,
  isCollapsed,
  onToggleCollapse,
}: SidebarProps) {
  const [isFeedlioAiOpen, setIsFeedlioAiOpen] = useState(false);

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-0 top-0 h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-purple-600 text-white shadow-2xl z-50"
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <h1 className="text-2xl font-bold">Feedlio</h1>
            </motion.div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="text-white hover:bg-white/20 ml-auto"
          >
            {isCollapsed ? (
              <Menu className="h-5 w-5" />
            ) : (
              <X className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Workspace Selector */}
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="px-4 pb-4"
          >
            <div className="rounded-lg bg-white/10 p-3 backdrop-blur-sm">
              <p className="text-sm font-medium">Default Workspace</p>
            </div>
          </motion.div>
        )}

        <Separator className="bg-white/20" />

        {/* Navigation Menu */}
        <ScrollArea className="flex-1 px-3 py-4">
          <nav className="space-y-1">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;

              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => onSectionChange(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                    "hover:bg-white/20",
                    isActive && "bg-white/30 shadow-lg"
                  )}
                  title={isCollapsed ? item.label : undefined}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {!isCollapsed && <span>{item.label}</span>}
                </motion.button>
              );
            })}
          </nav>
        </ScrollArea>

        <Separator className="bg-white/20" />

        {/* Feedlio AI Dropdown */}
        <div className="px-3 py-4">
          <motion.button
            onClick={() => setIsFeedlioAiOpen(!isFeedlioAiOpen)}
            className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-white/20 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Sparkles className="h-5 w-5 flex-shrink-0" />
            {!isCollapsed && (
              <>
                <span className="flex-1 text-left">Feedlio AI</span>
                <motion.div
                  animate={{ rotate: isFeedlioAiOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.div>
              </>
            )}
          </motion.button>

          <AnimatePresence>
            {isFeedlioAiOpen && !isCollapsed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <button
                  onClick={() => onSectionChange("content-studio")}
                  className={cn(
                    "w-full flex items-center gap-3 rounded-lg px-3 py-2 mt-1 text-sm hover:bg-white/20 transition-all ml-8",
                    activeSection === "content-studio" && "bg-white/30"
                  )}
                >
                  <ChevronRight className="h-4 w-4" />
                  <span>Content Studio</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Separator className="bg-white/20" />

        {/* User Profile */}
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="p-4"
          >
            <div className="flex items-center gap-3 rounded-lg bg-white/10 p-3 backdrop-blur-sm">
              <Avatar className="h-10 w-10">
                <AvatarImage src="/assets/images/default.svg" alt="User" />
                <AvatarFallback className="bg-purple-700 text-white">
                  UA
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium truncate">user@feedlio.com</p>
                <p className="text-xs text-white/70 truncate">Admin</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.aside>
  );
}
