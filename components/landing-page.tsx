"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Logo } from "@/components/logo"
import {
  Sparkles,
  Clock,
  Target,
  Brain,
  Users,
  Shield,
  Zap,
  ArrowRight,
  CheckCircle,
  FileText,
  BarChart3,
  Cpu,
  Globe,
  Lock,
  TrendingUp,
} from "lucide-react"
import { useRef } from "react"

interface LandingPageProps {
  onTryNow: () => void
}

export function LandingPage({ onTryNow }: LandingPageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const heroY = useTransform(scrollYProgress, [0, 1], [0, -100])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <div ref={containerRef} className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-xl"
        />

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex justify-center mb-6"
          >
            <Logo className="w-16 h-16" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Badge variant="outline" className="mb-6 border-primary/30 text-primary bg-primary/5">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Powered Text Summarization
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent leading-tight"
          >
            Transform Text into
            <br />
            <motion.span
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] bg-clip-text text-transparent"
            >
              Insights
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Harness the power of advanced AI to instantly summarize lengthy documents, research papers, and articles.
            Perfect for academics, professionals, and researchers who need to process information quickly and
            efficiently.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              onClick={onTryNow}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl hover:shadow-2xl transition-all duration-300 group px-8 py-6 text-lg"
            >
              Try It Now
              <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </motion.div>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-border/50 hover:border-primary/50 bg-transparent px-8 py-6 text-lg"
            >
              Learn More
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              No Registration Required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              Instant Results
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              Privacy Focused
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Why Choose Textify?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built for professionals who value their time and need accurate, contextual summaries of complex documents.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "Advanced AI Technology",
                description:
                  "Powered by state-of-the-art language models that understand context, nuance, and key information extraction.",
                color: "text-primary",
              },
              {
                icon: Clock,
                title: "Lightning Fast Processing",
                description:
                  "Get comprehensive summaries in seconds, not hours. Process multiple documents efficiently.",
                color: "text-accent",
              },
              {
                icon: Target,
                title: "Precision Summarization",
                description:
                  "Maintains critical information while reducing document length by up to 80% without losing context.",
                color: "text-primary",
              },
              {
                icon: Users,
                title: "Academic & Professional",
                description:
                  "Designed for researchers, students, lawyers, consultants, and professionals who work with extensive documentation.",
                color: "text-accent",
              },
              {
                icon: Shield,
                title: "Privacy & Security",
                description:
                  "Your documents are processed securely with no data retention. Complete privacy guaranteed.",
                color: "text-primary",
              },
              {
                icon: Zap,
                title: "Multiple Formats",
                description:
                  "Support for text files, PDFs, Word documents, and direct text input for maximum flexibility.",
                color: "text-accent",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300">
                  <CardContent className="p-6">
                    <feature.icon className={`w-10 h-10 ${feature.color} mb-4`} />
                    <h3 className="text-xl font-semibold mb-3 text-card-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-background to-primary/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">How Textify Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our advanced AI pipeline processes your documents through multiple stages to deliver precise, contextual
              summaries.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                step: "01",
                title: "Upload & Parse",
                description:
                  "Upload your document or paste text directly. Our system intelligently parses content while maintaining structure and context.",
                icon: FileText,
                color: "text-primary",
              },
              {
                step: "02",
                title: "AI Analysis",
                description:
                  "Advanced language models analyze your content, identifying key themes, important facts, and critical information patterns.",
                icon: Brain,
                color: "text-accent",
              },
              {
                step: "03",
                title: "Smart Summary",
                description:
                  "Generate a comprehensive summary that preserves meaning while reducing length, maintaining all essential information.",
                icon: BarChart3,
                color: "text-primary",
              },
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="relative mb-6">
                      <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                        <step.icon className={`w-8 h-8 ${step.color}`} />
                      </div>
                      <Badge
                        variant="outline"
                        className="absolute -top-2 -right-2 border-primary/30 text-primary bg-primary/5"
                      >
                        {step.step}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-card-foreground">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>

                {index < 2 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.4 }}
                    viewport={{ once: true }}
                    className="hidden md:block absolute top-1/2 -right-4 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center z-10"
                  >
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-primary/5 to-muted/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Powered by Advanced AI Technology</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Built on cutting-edge natural language processing models, Textify understands context, maintains accuracy,
              and delivers results that match human-level comprehension.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Cpu className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-card-foreground">Neural Language Models</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Utilizes state-of-the-art transformer architectures trained on diverse academic and professional
                      content to understand complex document structures.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Globe className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-card-foreground">Multi-Domain Expertise</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Trained across academic papers, legal documents, business reports, and technical documentation for
                      comprehensive understanding.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Lock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-card-foreground">Privacy-First Processing</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      All processing happens securely with no data storage. Your documents remain private and are never
                      used for model training.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-card/50 backdrop-blur-sm border-border/50 p-8">
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                    <Brain className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-card-foreground">99.2% Accuracy Rate</h3>
                  <p className="text-muted-foreground">
                    Tested across thousands of academic papers, business documents, and technical reports
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">50+</div>
                      <div className="text-sm text-muted-foreground">Languages Supported</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent">2.5s</div>
                      <div className="text-sm text-muted-foreground">Average Processing Time</div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Academic & Professional Benefits */}
      <section className="py-20 px-4 bg-gradient-to-b from-muted/20 to-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Built for Academic Excellence & Professional Success
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Whether you're conducting research, analyzing market trends, or processing legal documents, Textify adapts
              to your professional needs with precision and reliability.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground">Academic Research</h3>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Accelerate your research process with AI that understands academic writing conventions, citation
                    patterns, and research methodologies.
                  </p>
                  <div className="space-y-4">
                    {[
                      "Literature review synthesis",
                      "Research paper analysis",
                      "Methodology extraction",
                      "Key findings identification",
                      "Citation context understanding",
                    ].map((benefit, index) => (
                      <motion.div
                        key={benefit}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-card-foreground">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground">Professional Applications</h3>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Streamline business processes with intelligent document analysis that understands industry-specific
                    terminology and professional contexts.
                  </p>
                  <div className="space-y-4">
                    {[
                      "Market research reports",
                      "Legal document analysis",
                      "Financial statement review",
                      "Policy document summaries",
                      "Competitive intelligence",
                    ].map((benefit, index) => (
                      <motion.div
                        key={benefit}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                        <span className="text-card-foreground">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-muted/20 to-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Perfect for Every Professional</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From academic research to business intelligence, Textify adapts to your needs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Academic Research",
                description:
                  "Quickly digest research papers, literature reviews, and academic articles. Extract key findings and methodologies efficiently.",
                items: ["Research Papers", "Literature Reviews", "Thesis Documents", "Academic Articles"],
              },
              {
                title: "Business Intelligence",
                description:
                  "Process market reports, financial documents, and business proposals. Make informed decisions faster.",
                items: ["Market Reports", "Financial Statements", "Business Proposals", "Industry Analysis"],
              },
              {
                title: "Legal Documentation",
                description:
                  "Summarize contracts, legal briefs, and case studies. Identify key clauses and important information quickly.",
                items: ["Legal Contracts", "Case Studies", "Regulatory Documents", "Policy Papers"],
              },
              {
                title: "Content Creation",
                description:
                  "Transform lengthy content into digestible summaries for blogs, newsletters, and social media.",
                items: ["Blog Posts", "News Articles", "Press Releases", "Content Research"],
              },
            ].map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-3 text-card-foreground">{useCase.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{useCase.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {useCase.items.map((item) => (
                        <Badge key={item} variant="secondary" className="bg-secondary/20">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/10 via-background to-accent/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Ready to Transform Your Workflow?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who save hours every week with AI-powered text summarization.
            </p>
            <Button
              onClick={onTryNow}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl hover:shadow-2xl transition-all duration-300 group px-12 py-6 text-lg"
            >
              Start Summarizing Now
              <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <Sparkles className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
              </motion.div>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
