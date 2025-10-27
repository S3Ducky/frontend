"use client"

import { useState, useEffect } from "react"
import { Download, Shield, FolderOpen, Filter, MousePointer, Monitor, AlertTriangle, ChevronDown, ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Header from "@/components/Header"
import DownloadCards from "@/components/DownloadCards"

export default function S3DuckyLanding() {
  const [mounted, setMounted] = useState(false)
  const [expandedVersion, setExpandedVersion] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const features = [
    {
      icon: Shield,
      title: "Secure AWS Credentials",
      description: "Safe and encrypted storage of your AWS access keys with local-only authentication",
    },
    {
      icon: FolderOpen,
      title: "S3 Bucket Browsing",
      description: "Intuitive file browser with full metadata display and folder navigation",
    },
    {
      icon: Filter,
      title: "Advanced Filtering",
      description: "Filter files by prefix, extension, or custom patterns for quick discovery",
    },
    {
      icon: MousePointer,
      title: "Multi-Selection",
      description: "Select multiple files and folders for batch operations and ZIP downloads",
    },
    {
      icon: Monitor,
      title: "Modern GUI",
      description: "Clean, responsive Tkinter interface optimized for Windows desktop experience",
    },
    {
      icon: AlertTriangle,
      title: "Error Handling",
      description: "Robust error management with detailed logging and user-friendly messages",
    },
  ]

  const versions = [
    {
      version: "v1.0.0",
      date: "2025-01-07",
      changes: [
        "Initial release with core S3 browsing functionality",
        "Secure credential management system",
        "Multi-file selection and ZIP download",
        "Modern Tkinter GUI implementation",
      ],
    },
    {
      version: "v0.9.0-beta",
      date: "2024-12-15",
      changes: ["Beta release for testing", "Basic S3 bucket browsing", "File filtering capabilities"],
    },
  ]

  // Don't render theme toggle until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="min-h-screen bg-background preload">
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background theme-transition relative overflow-hidden pt-18">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-tr from-pink-400/15 to-cyan-500/15 rounded-full blur-3xl animate-pulse animate-delay-2s"></div>
        <div className="absolute -bottom-40 right-1/4 w-64 h-64 bg-gradient-to-tl from-yellow-400/10 to-orange-500/10 rounded-full blur-3xl animate-pulse animate-delay-4s"></div>
      </div>

      <Header />

      {/* Hero Section */}
      <section className="relative py-32 px-4 theme-transition">
        <div className="container mx-auto text-center max-w-5xl relative z-10">
          {/* Floating Elements */}
          <div className="absolute top-20 left-10 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-bounce opacity-60 animate-delay-1s"></div>
          <div className="absolute top-32 right-16 w-3 h-3 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full animate-bounce opacity-50 animate-delay-3s"></div>
          <div className="absolute bottom-20 left-20 w-2 h-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full animate-bounce opacity-40 animate-delay-2s"></div>

          <div className="mb-12 relative">
            {/* Animated Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 animate-spin animate-duration-20s"></div>
            <div className="absolute inset-4 rounded-full border border-gradient-to-r from-cyan-500/15 via-blue-500/15 to-purple-500/15 animate-spin animate-duration-15s animate-reverse"></div>
            <div className="absolute inset-6 rounded-full border border-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10 animate-spin animate-duration-20s"></div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-8 gradient-transition animate-fade-up relative drop-shadow-2xl text-shadow-glow">
            <span className="relative inline-block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-purple-400 dark:to-pink-400">
              S3Ducky
              {/* Enhanced Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 via-purple-600/30 to-pink-600/30 dark:from-blue-400/40 dark:via-purple-400/40 dark:to-pink-400/40 blur-2xl -z-10 animate-pulse"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20 dark:from-blue-300/30 dark:via-purple-300/30 dark:to-pink-300/30 blur-xl -z-10 animate-pulse animate-delay-1s"></div>
              {/* Light mode text shadow for better visibility */}
              <div className="absolute inset-0 text-black dark:text-transparent text-6xl md:text-8xl font-bold -z-5 drop-shadow-lg dark:drop-shadow-none">
                S3Ducky
              </div>
            </span>
          </h1>

          <p className="text-2xl md:text-3xl text-muted-foreground mb-10 theme-transition animate-fade-up animate-delay-02s">
            Modern S3 Bucket Viewer for Windows
          </p>

          <p className="text-xl text-muted-foreground mb-16 max-w-3xl mx-auto theme-transition animate-fade-up leading-relaxed animate-delay-04s">
            A powerful, secure, and user-friendly desktop application for browsing, managing, and downloading files from
            your AWS S3 buckets with stunning visual design.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-up animate-delay-06s">
            <Button
              size="lg"
              className="group text-xl px-10 py-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 gradient-transition shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 relative overflow-hidden"
              asChild
            >
              <a href="#download" className="flex items-center relative z-10">
                <Download className="w-6 h-6 mr-3 group-hover:animate-bounce" />
                Download S3Ducky v1.0.0
                {/* Button Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              </a>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="group text-xl px-10 py-8 border-2 border-gradient-to-r from-blue-500/50 via-purple-500/50 to-pink-500/50 bg-transparent/50 backdrop-blur-sm hover:bg-gradient-to-r hover:from-blue-500/10 hover:via-purple-500/10 hover:to-pink-500/10 theme-transition shadow-xl hover:shadow-purple-500/20 transform hover:scale-105 transition-all duration-300"
              asChild
            >
              <a href="#demo" className="flex items-center relative z-10">
                View Screenshots
                <div className="ml-3 w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full group-hover:animate-ping"></div>
              </a>
            </Button>
          </div>

          <div className="mt-16 flex justify-center items-center space-x-6 text-sm animate-fade-up animate-delay-08s">
            <Badge
              variant="secondary"
              className="group bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900/50 dark:to-blue-800/50 text-blue-800 dark:text-blue-200 theme-transition shadow-lg hover:shadow-blue-500/20 transform hover:scale-110 transition-all duration-300 px-4 py-2"
            >
              <div className="flex items-center">
                Windows 10+
                <div className="ml-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            </Badge>
            <Badge
              variant="secondary"
              className="group bg-gradient-to-r from-green-100 to-green-200 dark:from-green-900/50 dark:to-green-800/50 text-green-800 dark:text-green-200 theme-transition shadow-lg hover:shadow-green-500/20 transform hover:scale-110 transition-all duration-300 px-4 py-2"
            >
              <div className="flex items-center">
                Free & Open Source
                <div className="ml-2 w-2 h-2 bg-blue-500 rounded-full animate-pulse animate-delay-1s"></div>
              </div>
            </Badge>
            <Badge
              variant="secondary"
              className="group bg-gradient-to-r from-purple-100 to-purple-200 dark:from-purple-900/50 dark:to-purple-800/50 text-purple-800 dark:text-purple-200 theme-transition shadow-lg hover:shadow-purple-500/20 transform hover:scale-110 transition-all duration-300 px-4 py-2"
            >
              <div className="flex items-center">
                MIT License
                <div className="ml-2 w-2 h-2 bg-pink-500 rounded-full animate-pulse animate-delay-2s"></div>
              </div>
            </Badge>
          </div>
        </div>
      </section>

  {/* Features Section */}
  <section id="features" className="py-20 px-4 bg-muted/30 theme-transition relative overflow-hidden">
        {/* Section Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5"></div>
        <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 bg-gradient-to-tl from-purple-500/10 to-pink-500/10 rounded-full blur-xl animate-pulse animate-delay-2s"></div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 theme-transition bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-fade-up">Powerful Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto theme-transition animate-fade-up animate-delay-02s">
              Everything you need to manage your S3 buckets efficiently and securely
            </p>
            {/* Decorative Line */}
            <div className="mt-6 flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-fade-up animate-delay-04s"></div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 theme-transition group relative overflow-hidden animate-fade-up"
              >
                {/* Card Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Floating Particles */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-60 animate-bounce transition-opacity duration-500"></div>
                <div className="absolute bottom-4 left-4 w-1 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-40 animate-bounce transition-opacity duration-500"></div>

                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-4 shadow-lg gradient-transition group-hover:shadow-blue-500/25 group-hover:scale-110 transition-all duration-300 relative overflow-hidden">
                      <feature.icon className="w-6 h-6 text-white group-hover:animate-pulse transition-all duration-300" />
                      {/* Icon Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <h3 className="text-xl font-semibold theme-transition group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">{feature.title}</h3>
                  </div>
                  <p className="text-muted-foreground theme-transition group-hover:text-foreground/80 transition-colors duration-300">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

  {/* Screenshots / Action Section */}
  <section id="action" className="py-20 px-4 theme-transition relative overflow-hidden">
        {/* Section Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-blue-500/5"></div>
        <div className="absolute top-20 right-20 w-24 h-24 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-18 h-18 bg-gradient-to-tl from-blue-500/10 to-purple-500/10 rounded-full blur-xl animate-pulse animate-delay-3s"></div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 theme-transition bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent animate-fade-up">See S3Ducky in Action</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto theme-transition animate-fade-up animate-delay-02s">
              Explore the intuitive interface and powerful features through these screenshots
            </p>
            {/* Decorative Line */}
            <div className="mt-6 flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 rounded-full animate-fade-up animate-delay-04s"></div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 theme-transition group relative animate-fade-up animate-delay-01s">
              {/* Card Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Floating Particles */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-60 animate-bounce transition-opacity duration-500 animate-delay-02s"></div>
              <div className="absolute bottom-4 left-4 w-1 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-40 animate-bounce transition-opacity duration-500 animate-delay-03s"></div>

              <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 flex items-center justify-center relative overflow-hidden group-hover:from-blue-200 group-hover:to-purple-200 dark:group-hover:from-blue-800/30 dark:group-hover:to-purple-800/30 transition-all duration-500">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent animate-pulse"></div>
                  <div className="absolute inset-0 bg-gradient-to-tl from-purple-500/20 to-transparent animate-pulse animate-delay-1s"></div>
                </div>
                <div className="text-center relative z-10">
                  <Monitor className="w-16 h-16 mx-auto mb-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-all duration-300" />
                  <p className="text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">Main Interface</p>
                </div>
              </div>
              <CardContent className="p-4 relative z-10">
                <h3 className="font-semibold mb-2 theme-transition group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">Clean Modern Interface</h3>
                <p className="text-sm text-muted-foreground theme-transition group-hover:text-foreground/80 transition-colors duration-300">
                  Intuitive design with easy navigation and clear visual hierarchy
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 theme-transition group relative animate-fade-up animate-delay-02s">
              {/* Card Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Floating Particles */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-60 animate-bounce transition-opacity duration-500 animate-delay-04s"></div>
              <div className="absolute bottom-4 left-4 w-1 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-40 animate-bounce transition-opacity duration-500 animate-delay-06s"></div>

              <div className="aspect-video bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20 flex items-center justify-center relative overflow-hidden group-hover:from-green-200 group-hover:to-blue-200 dark:group-hover:from-green-800/30 dark:group-hover:to-blue-800/30 transition-all duration-500">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent animate-pulse"></div>
                  <div className="absolute inset-0 bg-gradient-to-tl from-blue-500/20 to-transparent animate-pulse animate-delay-1s"></div>
                </div>
                <div className="text-center relative z-10">
                  <FolderOpen className="w-16 h-16 mx-auto mb-4 text-green-600 dark:text-green-400 group-hover:scale-110 group-hover:text-green-700 dark:group-hover:text-green-300 transition-all duration-300" />
                  <p className="text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">File Browser</p>
                </div>
              </div>
              <CardContent className="p-4 relative z-10">
                <h3 className="font-semibold mb-2 theme-transition group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-300">S3 Bucket Explorer</h3>
                <p className="text-sm text-muted-foreground theme-transition group-hover:text-foreground/80 transition-colors duration-300">
                  Browse files and folders with full metadata display and navigation
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 theme-transition group relative animate-fade-up animate-delay-03s">
              {/* Card Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Floating Particles */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-60 animate-bounce transition-opacity duration-500 animate-delay-06s"></div>
              <div className="absolute bottom-4 left-4 w-1 h-1 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full opacity-0 group-hover:opacity-40 animate-bounce transition-opacity duration-500 animate-delay-09s"></div>

              <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 flex items-center justify-center relative overflow-hidden group-hover:from-purple-200 group-hover:to-pink-200 dark:group-hover:from-purple-800/30 dark:group-hover:to-pink-800/30 transition-all duration-500">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent animate-pulse"></div>
                  <div className="absolute inset-0 bg-gradient-to-tl from-pink-500/20 to-transparent animate-pulse animate-delay-1s"></div>
                </div>
                <div className="text-center relative z-10">
                  <MousePointer className="w-16 h-16 mx-auto mb-4 text-purple-600 dark:text-purple-400 group-hover:scale-110 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-all duration-300" />
                  <p className="text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">Multi-Selection</p>
                </div>
              </div>
              <CardContent className="p-4 relative z-10">
                <h3 className="font-semibold mb-2 theme-transition group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">Batch Operations</h3>
                <p className="text-sm text-muted-foreground theme-transition group-hover:text-foreground/80 transition-colors duration-300">
                  Select multiple files for batch downloads and ZIP creation
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

  {/* Version Info Section */}
  <section id="versions" className="py-20 px-4 bg-muted/30 theme-transition relative overflow-hidden">
        {/* Section Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-pink-500/5"></div>
        <div className="absolute top-16 left-16 w-22 h-22 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-16 right-16 w-20 h-20 bg-gradient-to-tl from-pink-500/10 to-cyan-500/10 rounded-full blur-xl animate-pulse animate-delay-4s"></div>

        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 theme-transition bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent animate-fade-up">Version History</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto theme-transition animate-fade-up animate-delay-02s">
              Stay updated with the latest features and improvements
            </p>
            {/* Decorative Line */}
            <div className="mt-6 flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full animate-fade-up animate-delay-04s"></div>
            </div>
          </div>
          <div className="space-y-4">
            {versions.map((version, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 theme-transition group relative overflow-hidden animate-fade-up"
              >
                {/* Card Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Floating Particles */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-60 animate-bounce transition-opacity duration-500 animate-delay-1s"></div>
                <div className="absolute bottom-4 left-4 w-1 h-1 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full opacity-0 group-hover:opacity-40 animate-bounce transition-opacity duration-500 animate-delay-2s"></div>

                <CardContent className="p-6 relative z-10">
                  <div
                    className="flex items-center justify-between cursor-pointer group/header"
                    onClick={() => setExpandedVersion(expandedVersion === version.version ? null : version.version)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shadow-lg gradient-transition group-hover/header:shadow-purple-500/25 group-hover/header:scale-110 transition-all duration-300 relative overflow-hidden">
                        <Badge className="bg-white text-purple-600 hover:bg-white group-hover/header:animate-pulse transition-all duration-300">{version.version}</Badge>
                        {/* Icon Glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-pink-600/20 opacity-0 group-hover/header:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold theme-transition group-hover/header:text-purple-600 dark:group-hover/header:text-purple-400 transition-colors duration-300">Version {version.version}</h3>
                        <p className="text-sm text-muted-foreground theme-transition">Released on {version.date}</p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 transition-all duration-300 group-hover/header:text-purple-600 ${
                        expandedVersion === version.version ? 'rotate-180 text-purple-600' : 'group-hover/header:rotate-12'
                      }`}
                    />
                  </div>
                  {expandedVersion === version.version && (
                    <div className="mt-6 pt-6 border-t border-border/50 animate-fade-in">
                      <h4 className="font-semibold mb-3 theme-transition text-purple-600 dark:text-purple-400">What's New:</h4>
                      <ul className="space-y-2">
                        {version.changes.map((change, changeIndex) => (
                          <li key={changeIndex} className={`flex items-start animate-fade-up ${
                            changeIndex === 0 ? 'animate-delay-01s' :
                            changeIndex === 1 ? 'animate-delay-02s' :
                            changeIndex === 2 ? 'animate-delay-03s' :
                            changeIndex === 3 ? 'animate-delay-04s' :
                            'animate-delay-05s'
                          }`}>
                            <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-2 mr-3 flex-shrink-0 animate-pulse"></div>
                            <p className="text-muted-foreground theme-transition hover:text-foreground/80 transition-colors duration-300">{change}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Get Started / Download Section */}
      <section id="get-started" className="py-20 px-4 theme-transition">
        <div className="container mx-auto max-w-4xl text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 theme-transition bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Download S3Ducky and start browsing your S3 buckets securely.</p>
        </div>
        <DownloadCards />
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-muted/50 theme-transition border-t">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 theme-transition">S3Ducky</h3>
              <p className="text-sm text-muted-foreground theme-transition">
                Modern S3 Bucket Viewer for Windows. Secure, fast, and user-friendly.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 theme-transition">Links</h4>
              <div className="space-y-2">
                <a href="#features" className="block text-sm text-muted-foreground hover:text-foreground transition-colors theme-transition">
                  Features
                </a>
                <a href="#demo" className="block text-sm text-muted-foreground hover:text-foreground transition-colors theme-transition">
                  Screenshots
                </a>
                <a href="#download" className="block text-sm text-muted-foreground hover:text-foreground transition-colors theme-transition">
                  Download
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 theme-transition">Connect</h4>
              <div className="flex space-x-4">
                <a
                  href="https://github.com/s3ducky"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors theme-transition"
                  title="View on GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors theme-transition"
                  title="External link"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-border/50">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-muted-foreground theme-transition">
                © 2025 S3Ducky.
              </p>
              <div className="flex items-center space-x-4 mt-4 md:mt-0">
                <Badge
                  variant="outline"
                  className="bg-background/50 theme-transition"
                >
                  v1.0.0
                </Badge>
                
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
