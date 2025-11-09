"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Badge } from "../ui/badge";
import { Slider } from "../ui/slider";
import { Switch } from "../ui/switch";

interface MusicStudioProps {
  onGenerate?: (config: object) => void;
}

export function MusicStudio({ onGenerate }: MusicStudioProps) {
  const [mode, setMode] = useState("text-to-music");
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("suno");
  const [mood, setMood] = useState("happy");
  const [genre, setGenre] = useState("pop");
  const [tempo, setTempo] = useState([120]);
  const [duration, setDuration] = useState("30");
  const [noiseReduction, setNoiseReduction] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    onGenerate?.({
      mode,
      prompt,
      model,
      mood,
      genre,
      tempo: tempo[0],
      duration,
      noiseReduction,
    });
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Mode Selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {["Text → Music", "Mood-based", "Genre-based", "Remix"].map(
          (option) => (
            <Button
              key={option}
              variant={
                mode ===
                option.toLowerCase().replace(/\s+/g, "-").replace("→", "to")
                  ? "default"
                  : "outline"
              }
              onClick={() =>
                setMode(
                  option.toLowerCase().replace(/\s+/g, "-").replace("→", "to")
                )
              }
              size="sm"
            >
              {option}
            </Button>
          )
        )}
      </div>

      {/* Main Form */}
      <Card>
        <CardContent className="p-6 space-y-4">
          {/* Prompt Input */}
          <div className="space-y-2">
            <Label htmlFor="music-prompt">Music Description</Label>
            <Textarea
              id="music-prompt"
              placeholder="Describe the music you want to create..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          {/* AI Model Selection */}
          <div className="space-y-2">
            <Label htmlFor="music-model">AI Model</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger id="music-model">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="suno">Suno AI</SelectItem>
                <SelectItem value="mubert">Mubert</SelectItem>
                <SelectItem value="musicgen">MusicGen</SelectItem>
                <SelectItem value="meta">Meta AudioCraft</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mood Selection */}
          <div className="space-y-2">
            <Label>Mood</Label>
            <div className="flex flex-wrap gap-2">
              {[
                "Happy",
                "Sad",
                "Energetic",
                "Calm",
                "Dramatic",
                "Uplifting",
              ].map((m) => (
                <Badge
                  key={m}
                  variant={mood === m.toLowerCase() ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setMood(m.toLowerCase())}
                >
                  {m}
                </Badge>
              ))}
            </div>
          </div>

          {/* Genre Selection */}
          <div className="space-y-2">
            <Label htmlFor="genre">Genre</Label>
            <Select value={genre} onValueChange={setGenre}>
              <SelectTrigger id="genre">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pop">Pop</SelectItem>
                <SelectItem value="rock">Rock</SelectItem>
                <SelectItem value="electronic">Electronic</SelectItem>
                <SelectItem value="classical">Classical</SelectItem>
                <SelectItem value="jazz">Jazz</SelectItem>
                <SelectItem value="hiphop">Hip Hop</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tempo Control */}
          <div className="space-y-2">
            <Label>Tempo: {tempo[0]} BPM</Label>
            <Slider
              value={tempo}
              onValueChange={setTempo}
              min={60}
              max={180}
              step={1}
            />
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <Label htmlFor="duration">Duration</Label>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger id="duration">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 seconds</SelectItem>
                <SelectItem value="30">30 seconds</SelectItem>
                <SelectItem value="60">1 minute</SelectItem>
                <SelectItem value="120">2 minutes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Advanced Options */}
          <div className="space-y-3 pt-4 border-t border-border/60">
            <div className="flex items-center justify-between">
              <Label htmlFor="noise-reduction">Noise Reduction</Label>
              <Switch
                id="noise-reduction"
                checked={noiseReduction}
                onCheckedChange={setNoiseReduction}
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
                Generating Music...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 mr-2" />
                Generate Music
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
