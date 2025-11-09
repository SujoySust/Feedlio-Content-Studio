"use client";

import { Image, Sparkles, Upload, Wand2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Switch } from "../ui/switch";
import { Textarea } from "../ui/textarea";

interface ImageStudioProps {
  onGenerate?: (config: object) => void;
}

export function ImageStudio({ onGenerate }: ImageStudioProps) {
  const [mode, setMode] = useState<"text-to-image" | "image-to-image">(
    "text-to-image"
  );
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("flux");
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [stylePreset, setStylePreset] = useState("realistic");
  const [backgroundRemoval, setBackgroundRemoval] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    onGenerate?.({
      mode,
      prompt,
      model,
      aspectRatio,
      stylePreset,
      backgroundRemoval,
    });
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Mode Selection */}
      <div className="flex gap-3">
        <Button
          variant={mode === "text-to-image" ? "default" : "outline"}
          onClick={() => setMode("text-to-image")}
          className="flex-1"
        >
          <Wand2 className="h-4 w-4 mr-2" />
          Text → Image
        </Button>
        <Button
          variant={mode === "image-to-image" ? "default" : "outline"}
          onClick={() => setMode("image-to-image")}
          className="flex-1"
        >
          <Image className="h-4 w-4 mr-2" />
          Image → Image
        </Button>
      </div>

      {/* Main Form */}
      <Card>
        <CardContent className="p-6 space-y-4">
          {/* Prompt Input */}
          <div className="space-y-2">
            <Label htmlFor="prompt">Prompt</Label>
            <Textarea
              id="prompt"
              placeholder="Describe the image you want to generate..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          {/* Image Upload (for image-to-image) */}
          {mode === "image-to-image" && (
            <div className="space-y-2">
              <Label>Source Image</Label>
              <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-pink-500 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  PNG, JPG up to 10MB
                </p>
              </div>
            </div>
          )}

          {/* AI Model Selection */}
          <div className="space-y-2">
            <Label htmlFor="model">AI Model</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger id="model">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="flux">Flux</SelectItem>
                <SelectItem value="leonardo">Leonardo</SelectItem>
                <SelectItem value="dalle">DALL·E 3</SelectItem>
                <SelectItem value="stability">Stability AI</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Style Presets */}
          <div className="space-y-2">
            <Label>Style Preset</Label>
            <div className="flex flex-wrap gap-2">
              {[
                "Realistic",
                "Artistic",
                "Anime",
                "Digital Art",
                "Cinematic",
                "Sketch",
              ].map((style) => (
                <Badge
                  key={style}
                  variant={
                    stylePreset === style.toLowerCase() ? "default" : "outline"
                  }
                  className="cursor-pointer"
                  onClick={() => setStylePreset(style.toLowerCase())}
                >
                  {style}
                </Badge>
              ))}
            </div>
          </div>

          {/* Aspect Ratio */}
          <div className="space-y-2">
            <Label htmlFor="aspect-ratio">Aspect Ratio</Label>
            <Select value={aspectRatio} onValueChange={setAspectRatio}>
              <SelectTrigger id="aspect-ratio">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1:1">1:1 (Square)</SelectItem>
                <SelectItem value="16:9">16:9 (Landscape)</SelectItem>
                <SelectItem value="9:16">9:16 (Portrait)</SelectItem>
                <SelectItem value="4:3">4:3 (Standard)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Advanced Options */}
          <div className="space-y-3 pt-4 border-t border-border/60">
            <div className="flex items-center justify-between">
              <Label htmlFor="bg-removal">Background Removal</Label>
              <Switch
                id="bg-removal"
                checked={backgroundRemoval}
                onCheckedChange={setBackgroundRemoval}
              />
            </div>
          </div>

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Sparkles className="h-5 w-5 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 mr-2" />
                Generate Image
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
