"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Image, Video, Mic, Music, FolderOpen } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageStudio } from "./studios/image-studio";
import { MusicStudio } from "./studios/music-studio";
import { MyContent } from "./studios/my-content";
import { VideoStudio } from "./studios/video-studio";
import { VoiceStudio } from "./studios/voice-studio";

interface ContentStudioProps {
  onTabChange?: (tab: string) => void;
}

export function ContentStudio({ onTabChange }: ContentStudioProps) {
  const [activeTab, setActiveTab] = useState("image");

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    onTabChange?.(value);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="h-full flex flex-col"
    >
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
          Feedlio AI Content Studio
        </h1>
        <p className="text-muted-foreground mt-2">
          Create, edit, and manage AI-powered content.
        </p>
      </div>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={handleTabChange}
        className="flex-1 flex flex-col"
      >
        <TabsList className="grid w-full grid-cols-5 mb-6">
          <TabsTrigger value="image" className="flex items-center gap-2">
            <Image className="h-4 w-4" />
            <span className="hidden sm:inline">Image Studio</span>
          </TabsTrigger>
          <TabsTrigger value="video" className="flex items-center gap-2">
            <Video className="h-4 w-4" />
            <span className="hidden sm:inline">Video Studio</span>
          </TabsTrigger>
          <TabsTrigger value="voice" className="flex items-center gap-2">
            <Mic className="h-4 w-4" />
            <span className="hidden sm:inline">Voiceover</span>
          </TabsTrigger>
          <TabsTrigger value="music" className="flex items-center gap-2">
            <Music className="h-4 w-4" />
            <span className="hidden sm:inline">Music Studio</span>
          </TabsTrigger>
          <TabsTrigger value="content" className="flex items-center gap-2">
            <FolderOpen className="h-4 w-4" />
            <span className="hidden sm:inline">My Content</span>
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-auto">
          <TabsContent value="image" className="mt-0">
            <ImageStudio />
          </TabsContent>

          <TabsContent value="video" className="mt-0">
            <VideoStudio />
          </TabsContent>

          <TabsContent value="voice" className="mt-0">
            <VoiceStudio />
          </TabsContent>

          <TabsContent value="music" className="mt-0">
            <MusicStudio />
          </TabsContent>

          <TabsContent value="content" className="mt-0">
            <MyContent />
          </TabsContent>
        </div>
      </Tabs>
    </motion.div>
  );
}
