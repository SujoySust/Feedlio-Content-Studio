"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Image as ImageIcon,
  Video,
  Mic,
  Music,
  Download,
  Eye,
  Trash2,
  Edit,
  MoreVertical,
  FolderOpen,
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

type ContentType = "image" | "video" | "voice" | "music";

interface ContentItem {
  id: string;
  type: ContentType;
  title: string;
  thumbnail: string;
  date: string;
  tags: string[];
  model: string;
}

// Mock data - replace with actual data
const mockContent: ContentItem[] = [
  {
    id: "1",
    type: "image",
    title: "Sunset landscape",
    thumbnail: "/file.svg",
    date: "2025-01-08",
    tags: ["landscape", "nature"],
    model: "DALL·E 3",
  },
  {
    id: "2",
    type: "video",
    title: "Product showcase",
    thumbnail: "/file.svg",
    date: "2025-01-07",
    tags: ["marketing", "product"],
    model: "RunwayML",
  },
  {
    id: "3",
    type: "voice",
    title: "Professional voiceover",
    thumbnail: "/file.svg",
    date: "2025-01-06",
    tags: ["voiceover", "professional"],
    model: "ElevenLabs",
  },
  {
    id: "4",
    type: "music",
    title: "Background music",
    thumbnail: "/file.svg",
    date: "2025-01-05",
    tags: ["music", "background"],
    model: "Suno AI",
  },
  {
    id: "5",
    type: "image",
    title: "Abstract art",
    thumbnail: "/file.svg",
    date: "2025-01-04",
    tags: ["abstract", "art"],
    model: "Flux",
  },
  {
    id: "6",
    type: "video",
    title: "Animation loop",
    thumbnail: "/file.svg",
    date: "2025-01-03",
    tags: ["animation", "loop"],
    model: "Pika",
  },
];

const contentTypes = [
  { id: "all", label: "All", icon: Filter },
  { id: "image", label: "Images", icon: ImageIcon },
  { id: "video", label: "Videos", icon: Video },
  { id: "voice", label: "Voice", icon: Mic },
  { id: "music", label: "Music", icon: Music },
];

export function MyContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Get all unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    mockContent.forEach((item) => item.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags);
  }, []);

  // Filter content
  const filteredContent = useMemo(() => {
    return mockContent.filter((item) => {
      // Type filter
      if (selectedType !== "all" && item.type !== selectedType) {
        return false;
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (
          !item.title.toLowerCase().includes(query) &&
          !item.tags.some((tag) => tag.toLowerCase().includes(query)) &&
          !item.model.toLowerCase().includes(query)
        ) {
          return false;
        }
      }

      // Tag filter
      if (selectedTags.length > 0) {
        if (!selectedTags.some((tag) => item.tags.includes(tag))) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, selectedType, selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const getIcon = (type: ContentType) => {
    switch (type) {
      case "image":
        return ImageIcon;
      case "video":
        return Video;
      case "voice":
        return Mic;
      case "music":
        return Music;
    }
  };

  const getTypeColor = (type: ContentType) => {
    switch (type) {
      case "image":
        return "bg-pink-500";
      case "video":
        return "bg-purple-500";
      case "voice":
        return "bg-blue-500";
      case "music":
        return "bg-green-500";
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by title, tags, or model..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Type Filters */}
            <div className="flex flex-wrap gap-2">
              {contentTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <Button
                    key={type.id}
                    type="button"
                    variant={selectedType === type.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedType(type.id)}
                    className="flex items-center gap-2"
                  >
                    <Icon className="h-4 w-4" />
                    {type.label}
                  </Button>
                );
              })}
            </div>

            {/* Tag Filters */}
            {/* {allTags.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  Filter by tags:
                </p>
                <div className="flex flex-wrap gap-2">
                  {allTags.map((tag) => (
                    <Badge
                      key={tag}
                      variant={
                        selectedTags.includes(tag) ? "default" : "outline"
                      }
                      className="cursor-pointer"
                      onClick={() => toggleTag(tag)}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )} */}

            {/* Active Filters Summary */}
            {(selectedType !== "all" ||
              selectedTags.length > 0 ||
              searchQuery) && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Filter className="h-4 w-4" />
                <span>
                  Showing {filteredContent.length} of {mockContent.length} items
                </span>
                {(selectedType !== "all" || selectedTags.length > 0) && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedType("all");
                      setSelectedTags([]);
                    }}
                    className="h-auto p-0 text-primary hover:text-primary/80"
                  >
                    Clear filters
                  </Button>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Content Grid */}
      {filteredContent.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence>
            {filteredContent.map((item) => {
              const Icon = getIcon(item.type);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="group hover:shadow-lg transition-all overflow-hidden">
                    {/* Thumbnail */}
                    <div className="relative aspect-video bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                      <div
                        className={`absolute top-3 left-3 ${getTypeColor(
                          item.type
                        )} text-white p-2 rounded-lg`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <CardContent className="p-4">
                      <div className="space-y-2">
                        {/* Title and Actions */}
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold text-sm line-clamp-1">
                            {item.title}
                          </h3>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                Preview
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        {/* Metadata */}
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{item.model}</span>
                          <span>•</span>
                          <span>
                            {new Date(item.date).toLocaleDateString()}
                          </span>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1">
                          {item.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {/* Quick Actions */}
                        <div className="flex gap-2 pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="flex-1"
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            Preview
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="flex-1"
                          >
                            <Download className="h-3 w-3 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      ) : (
        <Card>
          <CardContent className="p-12">
            <div className="flex flex-col items-center justify-center text-center">
              <FolderOpen className="h-16 w-16 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No content found</h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                {searchQuery ||
                selectedType !== "all" ||
                selectedTags.length > 0
                  ? "Try adjusting your filters or search query."
                  : "Start creating AI-powered content using our studios and it will appear here."}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
