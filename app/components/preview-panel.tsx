"use client";

import { motion } from "framer-motion";
import { Image as ImageIcon, Video, Volume2, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface PreviewPanelProps {
  previewType?: "image" | "video" | "audio" | "none";
  previewContent?: string | null;
}

export function PreviewPanel({
  previewType = "none",
  previewContent = null,
}: PreviewPanelProps) {
  const renderPreview = () => {
    if (!previewContent || previewType === "none") {
      return (
        <div className="text-center p-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
              <Eye className="w-8 h-8 text-white" />
            </div>
          </motion.div>
          <h3 className="text-lg font-semibold mb-2">No Preview Available</h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            Generate content to see the preview here. Your image, video, or
            audio will be displayed in this panel.
          </p>
        </div>
      );
    }

    switch (previewType) {
      case "image":
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-full"
          >
            <img
              src={previewContent}
              alt="Generated preview"
              className="w-full h-full object-contain rounded-lg"
            />
          </motion.div>
        );

      case "video":
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <video
              src={previewContent}
              controls
              className="w-full h-full rounded-lg"
            >
              Your browser does not support the video tag.
            </video>
          </motion.div>
        );

      case "audio":
        return (
          <div className="text-center p-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center mx-auto mb-6">
                <Volume2 className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            <h3 className="text-lg font-semibold mb-4">Audio Preview</h3>
            <audio src={previewContent} controls className="w-full">
              Your browser does not support the audio element.
            </audio>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="h-full flex flex-col"
    >
      <Card className="flex-1 flex flex-col">
        <CardHeader className="p-6">
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Preview
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 flex-1 flex flex-col">
          <div className="flex-1 flex items-center justify-center rounded-lg border-2 border-dashed border-muted bg-muted/10 overflow-hidden">
            {renderPreview()}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
