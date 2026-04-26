"use client";

import { Button } from "@/components/ui/button";
import { Headphones } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { Spinner } from "@/components/ui/spinner";
import NewTranscribe from "@/components/new-transcribe";

export default function Home() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="max-w-4xl mx-auto flex items-center justify-center h-[80vh] flex-col gap-6">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="max-w-4xl mx-auto flex items-center justify-center h-[80vh]">
        <div className="flex flex-col gap-6 items-center text-center">
          <div className="mx-auto p-2 rounded-md bg-primary text-primary-foreground w-fit">
            <Headphones className="size-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-4xl font-bold tracking-tight">
              Ready to Transcribe?
            </h2>
            <p className="text-muted-foreground text-lg">
              Please sign in to your admin account to start transcribing audio.
            </p>
          </div>
          <Link href="/login">
            <Button size="lg" className="px-8">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    );
  }
  return <NewTranscribe />;
}
