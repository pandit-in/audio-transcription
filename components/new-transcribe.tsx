import React, { useCallback, useState, useTransition } from "react";
import { Button } from "./ui/button";
import {
  Calendar,
  Check,
  Copy,
  FileAudio,
  History,
  RotateCcw,
  Upload,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Spinner } from "./ui/spinner";
import { cn } from "@/lib/utils";
import { getTranscripts } from "@/app/actions/transcripts";

type Transcript = {
  id: string;
  userId: string;
  text: string;
  createdAt: Date;
};

export default function NewTranscribe() {
  const [isPending, startTransition] = useTransition();
  const [file, setFile] = useState<File | null>(null);
  const [transcript, setTranscript] = useState<string | null>(null);
  const [history, setHistory] = useState<Transcript[]>([]);
  const [copied, setCopied] = useState<string | null>(null);

  const loadHistory = useCallback(async () => {
    try {
      const data = await getTranscripts();
      setHistory(data);
    } catch (error) {
      console.error("Failed to load history:", error);
    }
  }, []);

  const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) return;

    startTransition(async () => {
      try {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/transcribe", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.error || "Failed to transcribe");
        }

        const data = await res.json();
        setTranscript(data.transcript);
        loadHistory(); // Refresh history
      } catch (error) {
        console.error(error);
      }
    });
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const reset = () => {
    setFile(null);
    setTranscript(null);
  };
  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="mt-10">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">
            New Transcription
          </h2>
          <p className="text-muted-foreground text-balance">
            Upload your audio file and Gemini will handle the rest.
          </p>
        </div>

        <Card className="bg-card/50 my-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="size-4 text-primary" />
              Upload Audio
            </CardTitle>
            <CardDescription>
              Supported formats: MP3, WAV, M4A, etc. (Max 25MB)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              id="transcribe-form"
              onSubmit={onSubmit}
              className="space-y-6"
            >
              <div
                className={cn(
                  "relative group cursor-pointer border border-dashed rounded-xl py-6 transition-all hover:border-primary/50 text-center",
                  file
                    ? "border-primary bg-primary/5"
                    : "border-muted-foreground/20",
                )}
                onClick={() => document.getElementById("audio-upload")?.click()}
              >
                <input
                  id="audio-upload"
                  type="file"
                  name="audio"
                  accept="audio/*"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
                <div className="flex flex-col items-center justify-center space-y-4">
                  <div className="p-3 rounded-full bg-background ring-1 ring-border group-hover:ring-primary/50 transition-all shadow-sm">
                    <FileAudio
                      className={cn(
                        "size-8 transition-colors",
                        file ? "text-primary" : "text-muted-foreground",
                      )}
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium text-lg tracking-tight">
                      {file ? file.name : "Select or drag and drop audio"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {file
                        ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
                        : "Up to 1 minute length"}
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-between items-center bg-muted/30">
            <Button
              variant="outline"
              size="sm"
              className="py-2"
              onClick={reset}
              disabled={isPending || (!file && !transcript)}
            >
              <RotateCcw className="size-4 mr-2" />
              Reset
            </Button>
            <Button
              type="submit"
              form="transcribe-form"
              disabled={!file || isPending}
              className="px-6 py-2"
            >
              {isPending ? (
                <>
                  <Spinner className="mr-2" />
                  Transcribing...
                </>
              ) : (
                "Start Transcription"
              )}
            </Button>
          </CardFooter>
        </Card>

        {transcript && (
          <Card className="bg-card/50 backdrop-blur-sm ring-1 ring-border animate-in zoom-in-95 duration-500">
            <CardHeader className="flex items-center justify-between">
              <CardTitle className="text-lg">Latest Result</CardTitle>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => copyToClipboard(transcript, "latest")}
                className="rounded-md cursor-pointer"
              >
                {copied === "latest" ? (
                  <Check className="size-4 text-green-500" />
                ) : (
                  <Copy className="size-4" />
                )}
              </Button>
            </CardHeader>
            <CardContent>
              <div className="bg-card rounded-lg px-4 py-2 font-mono border">
                {transcript}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <History className="size-5 text-primary" />
          <h3 className="text-lg font-semibold">History</h3>
        </div>

        <div className="space-y-4 max-h-[calc(100vh-250px)] overflow-y-auto pr-2 custom-scrollbar">
          {history.length === 0 ? (
            <div className="text-center p-8 border rounded-xl border-dashed text-muted-foreground bg-muted/20">
              No transcriptions yet.
            </div>
          ) : (
            history.map((item) => (
              <Card
                key={item.id}
                className="bg-card/40 backdrop-blur-sm group hover:bg-card/80"
              >
                <CardHeader className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="size-3" />
                    {new Date(item.createdAt).toLocaleDateString()} at{" "}
                    {new Date(item.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => copyToClipboard(item.text, item.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    {copied === item.id ? (
                      <Check className="size-4 text-green-500" />
                    ) : (
                      <Copy className="size-3" />
                    )}
                  </Button>
                </CardHeader>
                <CardContent>
                  <p className="text-sm -mt-2 line-clamp-3 text-muted-foreground">
                    {item.text}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
