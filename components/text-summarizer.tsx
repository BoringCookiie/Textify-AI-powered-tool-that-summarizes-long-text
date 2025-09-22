"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Loader2, Sparkles, FileText, Clock, Target, Upload, File, X, Settings } from "lucide-react"

export function TextSummarizer() {
  const [text, setText] = useState("")
  const [summary, setSummary] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [wordCount, setWordCount] = useState(0)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isProcessingFile, setIsProcessingFile] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [summaryLength, setSummaryLength] = useState("auto")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleTextChange = (value: string) => {
    setText(value)
    setWordCount(
      value
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0).length,
    )
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Check file type
    const allowedTypes = [
      "text/plain",
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ]
    if (!allowedTypes.includes(file.type) && !file.name.endsWith(".txt")) {
      alert("Please upload a text file (.txt), PDF, or Word document")
      return
    }

    setUploadedFile(file)
    setIsProcessingFile(true)

    try {
      if (file.type === "text/plain" || file.name.endsWith(".txt")) {
        const fileText = await file.text()
        setText(fileText)
        handleTextChange(fileText)
      } else {
        // For PDF and Word files, show a placeholder message
        const placeholderText = `File "${file.name}" uploaded successfully. In a real implementation, this would extract text from PDF/Word documents using appropriate libraries.`
        setText(placeholderText)
        handleTextChange(placeholderText)
      }
    } catch (error) {
      console.error("Error reading file:", error)
      alert("Error reading file. Please try again.")
    } finally {
      setIsProcessingFile(false)
    }
  }

  const removeFile = () => {
    setUploadedFile(null)
    setText("")
    setWordCount(0)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleSummarize = async () => {
    if (!text.trim()) return

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          text: text.trim(),
          summaryLength: summaryLength
        }),
      })

      const result = await response.json()

      if (response.ok) {
        setSummary(result.summary)
      } else {
        setError(result.error || "Failed to generate summary")
        setSummary("")
      }
    } catch (error) {
      console.error("Summarization error:", error)
      setError("Network error. Please try again.")
      setSummary("")
    } finally {
      setIsLoading(false)
    }
  }

  const clearAll = () => {
    setText("")
    setSummary("")
    setWordCount(0)
    setUploadedFile(null)
    setError(null)
    setSummaryLength("auto")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Input Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Card className="bg-card/50 backdrop-blur-sm border-border/50 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <FileText className="w-5 h-5 text-primary" />
              Input Text
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <Button
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isProcessingFile}
                  className="w-full sm:w-auto border-border/50 hover:border-primary/50 bg-transparent"
                >
                  {isProcessingFile ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload File
                    </>
                  )}
                </Button>
              </div>

              {uploadedFile && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 px-3 py-2 bg-primary/10 border border-primary/20 rounded-md"
                >
                  <File className="w-4 h-4 text-primary" />
                  <span className="text-sm text-primary truncate max-w-[200px]">{uploadedFile.name}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={removeFile}
                    className="h-6 w-6 p-0 hover:bg-destructive/20 hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </motion.div>
              )}
            </div>

            <Textarea
              placeholder="Paste your text here or upload a file to get started..."
              value={text}
              onChange={(e) => handleTextChange(e.target.value)}
              className="min-h-[200px] resize-none bg-input border-border/50 focus:border-primary/50 transition-colors"
            />

            {/* Summary Length Selection */}
            <div className="space-y-3">
              <Label htmlFor="summaryLength" className="text-sm font-medium flex items-center gap-2">
                <Settings className="w-4 h-4 text-primary" />
                Summary Length
              </Label>
              <Select value={summaryLength} onValueChange={setSummaryLength}>
                <SelectTrigger className="w-full sm:w-auto bg-input border-border/50 focus:border-primary/50">
                  <SelectValue placeholder="Choose summary length" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Auto (10-30% of original)</SelectItem>
                  <SelectItem value="very-short">Very Short (50-100 words)</SelectItem>
                  <SelectItem value="short">Short (100-200 words)</SelectItem>
                  <SelectItem value="medium">Medium (200-300 words)</SelectItem>
                  <SelectItem value="long">Long (300-500 words)</SelectItem>
                  <SelectItem value="very-long">Very Long (500+ words)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Choose how detailed you want your summary to be
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Badge variant="secondary" className="bg-secondary/20">
                  <Clock className="w-3 h-3 mr-1" />
                  {wordCount} words
                </Badge>
                {wordCount > 0 && (
                  <Badge variant="outline" className="border-primary/30 text-primary">
                    Ready to summarize
                  </Badge>
                )}
              </div>
              <div className="flex gap-2">
                {text && (
                  <Button
                    variant="outline"
                    onClick={clearAll}
                    className="border-border/50 hover:border-destructive/50 hover:text-destructive bg-transparent"
                  >
                    Clear
                  </Button>
                )}
                <Button
                  onClick={handleSummarize}
                  disabled={!text.trim() || isLoading}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Summarizing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Summarize
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Error Display */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-destructive/10 border border-destructive/20 rounded-lg p-4"
        >
          <p className="text-destructive text-sm">{error}</p>
          {error.includes("not configured") && (
            <p className="text-muted-foreground text-xs mt-2">
              Click the "AI Settings" button in the top right to configure your Hugging Face integration.
            </p>
          )}
        </motion.div>
      )}

      {/* Output Section */}
      <AnimatePresence>
        {(summary || isLoading) && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 shadow-xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-card-foreground">
                    <Target className="w-5 h-5 text-accent" />
                    Summary
                  </CardTitle>
                  {summary && (
                    <Badge variant="outline" className="border-primary/30 text-primary">
                      {summaryLength === "auto" ? "Auto Length" : 
                       summaryLength === "very-short" ? "Very Short" :
                       summaryLength === "short" ? "Short" :
                       summaryLength === "medium" ? "Medium" :
                       summaryLength === "long" ? "Long" : "Very Long"}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center space-y-4">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      >
                        <Sparkles className="w-8 h-8 text-primary mx-auto" />
                      </motion.div>
                      <p className="text-muted-foreground">Analyzing your text and generating summary...</p>
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="prose prose-sm max-w-none text-card-foreground"
                  >
                    <p className="leading-relaxed">{summary}</p>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Features Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid md:grid-cols-3 gap-6"
      >
        {[
          {
            icon: Sparkles,
            title: "AI-Powered",
            description: "Advanced algorithms analyze and distill key information",
          },
          {
            icon: Clock,
            title: "Lightning Fast",
            description: "Get summaries in seconds, not minutes",
          },
          {
            icon: Target,
            title: "Precise Results",
            description: "Maintains context while reducing length by up to 80%",
          },
        ].map((feature, index) => (
          <motion.div
            key={feature.title}
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Card className="bg-card/30 backdrop-blur-sm border-border/30 hover:border-primary/30 transition-all duration-300 cursor-pointer">
              <CardContent className="pt-6 text-center">
                <feature.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-card-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
