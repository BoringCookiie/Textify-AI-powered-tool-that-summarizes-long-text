"use client"

import { useState } from "react"
import { TextSummarizer } from "@/components/text-summarizer"
import { LandingPage } from "@/components/landing-page"
import { Logo } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { HuggingFaceSetup } from "@/components/huggingface-setup"
import { Button } from "@/components/ui/button"
import { Settings, ArrowLeft } from "lucide-react"

export default function Home() {
  const [currentView, setCurrentView] = useState<"landing" | "tool">("landing")
  const [showHFSetup, setShowHFSetup] = useState(false)

  const handleTryNow = () => {
    setCurrentView("tool")
  }

  const handleBackToLanding = () => {
    setCurrentView("landing")
  }

  if (currentView === "landing") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden">
        {/* Theme toggle component in top left */}
        <ThemeToggle className="absolute top-4 left-4 z-50" />

        <LandingPage onTryNow={handleTryNow} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden">
      {/* Navigation Header */}
      <div className="relative z-50 flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          {/* Theme toggle component in top left */}
          <ThemeToggle />

          {/* Back to landing button */}
          <Button
            variant="outline"
            onClick={handleBackToLanding}
            className="border-border/50 hover:border-primary/50 bg-transparent"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>

        {/* Settings button for Hugging Face integration */}
        <Button
          variant="outline"
          onClick={() => setShowHFSetup(true)}
          className="border-border/50 hover:border-primary/50 bg-transparent"
        >
          <Settings className="w-4 h-4 mr-2" />
          AI Settings
        </Button>
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="text-center mb-12 space-y-6">
          <div className="flex justify-center mb-6">
            <Logo className="w-16 h-16" />
          </div>
          <h1 className="text-6xl font-bold text-foreground mb-4 text-balance">Textify</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Transform complex content into clear, digestible summaries in seconds with AI precision
          </p>
        </div>

        <TextSummarizer />
      </div>

      {/* Hugging Face Setup Modal */}
      {showHFSetup && <HuggingFaceSetup onClose={() => setShowHFSetup(false)} />}
    </div>
  )
}
