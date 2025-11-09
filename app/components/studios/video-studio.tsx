"use client";

import { Film, Sparkles, Upload, Video } from "lucide-react";
import { useState } from "react";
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

interface VideoStudioProps {
  onGenerate?: (config: object) => void;
}

export function VideoStudio({ onGenerate }: VideoStudioProps) {
  const [mode, setMode] = useState<"text-to-video" | "image-to-video">(
    "text-to-video"
  );
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("runway");
  const [duration, setDuration] = useState("5");
  const [addVoice, setAddVoice] = useState(false);
  const [addSubtitles, setAddSubtitles] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    onGenerate?.({ mode, prompt, model, duration, addVoice, addSubtitles });
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Mode Selection */}
      <div className="flex gap-3">
        <Button
          variant={mode === "text-to-video" ? "default" : "outline"}
          onClick={() => setMode("text-to-video")}
          className="flex-1"
        >
          <Film className="h-4 w-4 mr-2" />
          Text → Video
        </Button>
        <Button
          variant={mode === "image-to-video" ? "default" : "outline"}
          onClick={() => setMode("image-to-video")}
          className="flex-1"
        >
          <Video className="h-4 w-4 mr-2" />
          Images → Video
        </Button>
      </div>

      {/* Main Form */}
      <Card>
        <CardContent className="p-6 space-y-4">
          {/* Prompt Input */}
          <div className="space-y-2">
            <Label htmlFor="video-prompt">Video Description</Label>
            <Textarea
              id="video-prompt"
              placeholder="Describe the video scene you want to create..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          {/* Image Upload (for image-to-video) */}
          {mode === "image-to-video" && (
            <div className="space-y-2">
              <Label>Source Images</Label>
              <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-purple-500 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Upload images to animate
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Multiple images supported
                </p>
              </div>
            </div>
          )}

          {/* AI Model Selection */}
          <div className="space-y-2">
            <Label htmlFor="video-model">AI Model</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger id="video-model">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="runway">RunwayML Gen-2</SelectItem>
                <SelectItem value="pika">Pika Labs</SelectItem>
                <SelectItem value="kaiber">Kaiber</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <Label htmlFor="duration">Duration</Label>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger id="duration">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3">3 seconds</SelectItem>
                <SelectItem value="5">5 seconds</SelectItem>
                <SelectItem value="10">10 seconds</SelectItem>
                <SelectItem value="15">15 seconds</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Advanced Options */}
          <div className="space-y-3 pt-4 border-t border-border/60">
            <div className="flex items-center justify-between">
              <Label htmlFor="add-voice">Add Voiceover</Label>
              <Switch
                id="add-voice"
                checked={addVoice}
                onCheckedChange={setAddVoice}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="add-subtitles">Add Subtitles</Label>
              <Switch
                id="add-subtitles"
                checked={addSubtitles}
                onCheckedChange={setAddSubtitles}
              />
            </div>
          </div>

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="w-full bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Sparkles className="h-5 w-5 mr-2 animate-spin" />
                Generating Video...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 mr-2" />
                Generate Video
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
