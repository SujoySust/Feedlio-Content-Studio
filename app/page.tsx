"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ContentStudio } from "./components/content-studio";
import { PreviewPanel } from "./components/preview-panel";
import { Card, CardHeader, CardTitle, CardContent } from "./components/ui/card";
import { Sidebar } from "./components/sidebar";

function App() {
  const [activeSection, setActiveSection] = useState("content-studio");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [previewType, setPreviewType] = useState<
    "image" | "video" | "audio" | "none"
  >("none");
  const [previewContent, setPreviewContent] = useState<string | null>(null);

  const handleTabChange = (tab: string) => {
    // Update preview type based on active tab
    switch (tab) {
      case "image":
        setPreviewType("image");
        break;
      case "video":
        setPreviewType("video");
        break;
      case "voice":
      case "music":
        setPreviewType("audio");
        break;
      default:
        setPreviewType("none");
    }
    setPreviewContent(null);
  };

  const renderContent = () => {
    if (activeSection === "content-studio") {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          <div className="lg:col-span-2">
            <ContentStudio onTabChange={handleTabChange} />
          </div>
          <div className="lg:col-span-1">
            <PreviewPanel
              previewType={previewType}
              previewContent={previewContent}
            />
          </div>
        </div>
      );
    }

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card>
          <CardHeader className="p-6">
            <CardTitle className="capitalize">{activeSection}</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <p className="text-muted-foreground">
              This section is under construction. Navigate to Content Studio
              from the Feedlio AI menu to explore AI content creation tools.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      <motion.main
        initial={false}
        animate={{
          marginLeft: isSidebarCollapsed ? 80 : 280,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="p-6 min-h-screen"
      >
        <div className="max-w-[1800px] mx-auto h-full">{renderContent()}</div>
      </motion.main>
    </div>
  );
}

export default App;
