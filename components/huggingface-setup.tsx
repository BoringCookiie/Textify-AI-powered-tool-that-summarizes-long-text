"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Settings, Key, TestTube, CheckCircle, AlertCircle, ExternalLink, Loader2 } from "lucide-react"

interface HuggingFaceSetupProps {
  onClose: () => void
}

export function HuggingFaceSetup({ onClose }: HuggingFaceSetupProps) {
  const [apiKey, setApiKey] = useState("")
  const [modelName, setModelName] = useState("Falconsai/text_summarization")
  const [testText, setTestText] = useState(
    "This is a sample text to test the Hugging Face integration. The quick brown fox jumps over the lazy dog. This sentence is used to test various text processing capabilities.",
  )
  const [isTestingConnection, setIsTestingConnection] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null)
  const [savedConfig, setSavedConfig] = useState(false)

  const handleTestConnection = async () => {
    if (!apiKey.trim()) {
      setTestResult({ success: false, message: "Please enter your Hugging Face API key" })
      return
    }

    setIsTestingConnection(true)
    setTestResult(null)

    try {
      const response = await fetch("/api/test-huggingface", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          apiKey,
          modelName,
          testText,
        }),
      })

      const result = await response.json()

      if (response.ok) {
        setTestResult({
          success: true,
          message: `Connection successful! Model responded with: "${result.summary.substring(0, 100)}..."`,
        })
      } else {
        setTestResult({
          success: false,
          message: result.error || "Failed to connect to Hugging Face API",
        })
      }
    } catch (error) {
      setTestResult({
        success: false,
        message: "Network error. Please check your connection and try again.",
      })
    } finally {
      setIsTestingConnection(false)
    }
  }

  const handleSaveConfiguration = async () => {
    if (!apiKey.trim()) {
      setTestResult({ success: false, message: "Please enter your Hugging Face API key" })
      return
    }

    setIsSaving(true)

    try {
      const response = await fetch("/api/save-huggingface-config", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          apiKey,
          modelName,
        }),
      })

      if (response.ok) {
        setSavedConfig(true)
        setTestResult({ success: true, message: "Configuration saved successfully!" })
        setTimeout(() => {
          onClose()
        }, 2000)
      } else {
        const result = await response.json()
        setTestResult({ success: false, message: result.error || "Failed to save configuration" })
      }
    } catch (error) {
      setTestResult({ success: false, message: "Failed to save configuration" })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <Card className="bg-card/95 backdrop-blur-sm border-border/50 shadow-2xl">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <Settings className="w-5 h-5 text-primary" />
                Hugging Face Integration Setup
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Configure your Hugging Face API integration to power the text summarization with your custom model.
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* API Key Section */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4 text-primary" />
                <Label htmlFor="apiKey" className="text-sm font-medium">
                  Hugging Face API Key
                </Label>
                <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                  Required
                </Badge>
              </div>
              <Input
                id="apiKey"
                type="password"
                placeholder="hf_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground">
                Get your API key from{" "}
                <a
                  href="https://huggingface.co/settings/tokens"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline inline-flex items-center gap-1"
                >
                  Hugging Face Settings
                  <ExternalLink className="w-3 h-3" />
                </a>
              </p>
            </div>

            {/* Model Selection */}
            <div className="space-y-3">
              <Label htmlFor="modelName" className="text-sm font-medium">
                Model Name
              </Label>
              <Input
                id="modelName"
                placeholder="Falconsai/text_summarization"
                value={modelName}
                onChange={(e) => setModelName(e.target.value)}
                className="font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground">
                Your model: Falconsai/text_summarization | Other options: facebook/bart-large-cnn, google/pegasus-xsum
              </p>
            </div>

            {/* Test Section */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <TestTube className="w-4 h-4 text-accent" />
                <Label htmlFor="testText" className="text-sm font-medium">
                  Test Text (Optional)
                </Label>
              </div>
              <Textarea
                id="testText"
                placeholder="Enter some text to test the integration..."
                value={testText}
                onChange={(e) => setTestText(e.target.value)}
                className="min-h-[100px] text-sm"
              />
            </div>

            {/* Test Result */}
            {testResult && (
              <Alert
                className={
                  testResult.success ? "border-green-500/50 bg-green-500/10" : "border-red-500/50 bg-red-500/10"
                }
              >
                <div className="flex items-start gap-2">
                  {testResult.success ? (
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  )}
                  <AlertDescription className="text-sm">{testResult.message}</AlertDescription>
                </div>
              </Alert>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                onClick={handleTestConnection}
                disabled={isTestingConnection || !apiKey.trim()}
                variant="outline"
                className="flex-1 border-border/50 hover:border-primary/50 bg-transparent"
              >
                {isTestingConnection ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Testing Connection...
                  </>
                ) : (
                  <>
                    <TestTube className="w-4 h-4 mr-2" />
                    Test Connection
                  </>
                )}
              </Button>

              <Button
                onClick={handleSaveConfiguration}
                disabled={isSaving || !apiKey.trim() || savedConfig}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : savedConfig ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Settings className="w-4 h-4 mr-2" />
                    Save Configuration
                  </>
                )}
              </Button>
            </div>

            {/* Info Section */}
            <div className="bg-muted/20 rounded-lg p-4 space-y-2">
              <h4 className="text-sm font-medium text-card-foreground">Setup Instructions:</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>
                  • Get your API token from <strong>huggingface.co/settings/tokens</strong>
                </li>
                <li>• Your Falconsai/text_summarization model is pre-configured</li>
                <li>• Click "Test Connection" to verify your token works</li>
                <li>• Save configuration to start using AI-powered summarization</li>
                <li>• Your token is stored securely and never shared</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
