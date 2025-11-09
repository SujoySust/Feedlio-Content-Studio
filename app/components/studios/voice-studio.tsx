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
interface VoiceStudioProps {
  onGenerate?: (config: object) => void;
}

export function VoiceStudio({ onGenerate }: VoiceStudioProps) {
  const [mode, setMode] = useState("text-to-voice");
  const [text, setText] = useState("");
  const [model, setModel] = useState("elevenlabs");
  const [voice, setVoice] = useState("male-1");
  const [tone, setTone] = useState("professional");
  const [pitch, setPitch] = useState([50]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    onGenerate?.({ mode, text, model, voice, tone, pitch: pitch[0] });
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Mode Selection */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {["Text → Voice", "Voice → Voice", "Translate", "Clone", "Change"].map(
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
          {/* Text Input */}
          <div className="space-y-2">
            <Label htmlFor="voice-text">Text</Label>
            <Textarea
              id="voice-text"
              placeholder="Enter the text you want to convert to speech..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={5}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground">
              {text.length} characters
            </p>
          </div>

          {/* AI Model Selection */}
          <div className="space-y-2">
            <Label htmlFor="voice-model">AI Model</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger id="voice-model">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="elevenlabs">ElevenLabs</SelectItem>
                <SelectItem value="openai">OpenAI TTS</SelectItem>
                <SelectItem value="bark">Bark</SelectItem>
                <SelectItem value="playht">Play.ht</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Voice Selection */}
          <div className="space-y-2">
            <Label htmlFor="voice-select">Voice</Label>
            <Select value={voice} onValueChange={setVoice}>
              <SelectTrigger id="voice-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male-1">Male - Professional</SelectItem>
                <SelectItem value="female-1">Female - Professional</SelectItem>
                <SelectItem value="male-2">Male - Casual</SelectItem>
                <SelectItem value="female-2">Female - Casual</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tone Selection */}
          <div className="space-y-2">
            <Label>Tone</Label>
            <div className="flex flex-wrap gap-2">
              {["Professional", "Casual", "Energetic", "Calm", "Friendly"].map(
                (t) => (
                  <Badge
                    key={t}
                    variant={tone === t.toLowerCase() ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => setTone(t.toLowerCase())}
                  >
                    {t}
                  </Badge>
                )
              )}
            </div>
          </div>

          {/* Pitch Control */}
          <div className="space-y-2">
            <Label>Pitch: {pitch[0]}%</Label>
            <Slider value={pitch} onValueChange={setPitch} max={100} step={1} />
          </div>

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={!text.trim() || isGenerating}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Sparkles className="h-5 w-5 mr-2 animate-spin" />
                Generating Voice...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 mr-2" />
                Generate Voiceover
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
