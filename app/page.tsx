"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function RikaabHomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState([{ type: "bot", text: "Hello! What can I help you with today?" }])
  const [isConnectingToAgent, setIsConnectingToAgent] = useState(false)
  const [isConnectedToAgent, setIsConnectedToAgent] = useState(false)
  const [userMessage, setUserMessage] = useState("")
  const [isWaitingForAgent, setIsWaitingForAgent] = useState(false)
  const [showSupportPage, setShowSupportPage] = useState(false)
  const [isAiThinking, setIsAiThinking] = useState(false)

  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" })
  const [status, setStatus] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (data.success) {
        setStatus("✅ Message sent successfully!")
        setFormData({ name: "", email: "", phone: "", message: "" })
      } else {
        setStatus("❌ Failed to send message, try again.")
      }
    } catch (err) {
      console.error(err)
      setStatus("⚠️ Error connecting to server.")
    }
  }

  const heroImages = [
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2024-09-01T08-33-33.138Z_fvfff-2024-09-01T08-33-33.139Z.jpg-KJZlNMDReUMqxh1ZkhmE4VCOQ40Hty.jpeg",
      alt: "Rikaab App User - Woman",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2024-08-24T09-03-20.744Z_wsaaa-2024-08-24T09-03-20.745Z-AkS4tE8fqtmhIn88JzsTOQWpinvyxk.png",
      alt: "Rikaab App User - Man",
    },
  ]

  const predefinedQuestions = [
    {
      question: "How do I book a ride?",
      answer:
        "To book a ride, simply open the Rikaab app, enter your pickup and destination locations, choose your preferred vehicle type, and confirm your booking. A driver will be assigned to you shortly!",
    },
    {
      question: "What services does Rikaab offer?",
      answer:
        "Rikaab offers multiple services including Rikaab Taxi for rides, Rikaab Suuq for shopping, and Food delivery. We're your one-stop app for all your daily needs in Mogadishu!",
    },
    {
      question: "How can I track my order?",
      answer:
        "You can track your order in real-time through the Rikaab app. Once your order is confirmed, you'll see live updates on your driver's location and estimated arrival time.",
    },
    {
      question: "What are your operating hours?",
      answer:
        "Rikaab operates 24/7 for taxi services. Food delivery and shopping services are available from 6 AM to 11 PM daily.",
    },
    {
      question: "How do I become a Rikaab driver?",
      answer:
        "To become a Rikaab driver, you need a valid driver's license, vehicle registration, and insurance. Visit our driver registration page or contact our support team for more details.",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const scrollToServices = () => {
    const servicesSection = document.getElementById("services")
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleSupportClick = () => {
    setShowSupportPage(true)
    setIsMenuOpen(false)
  }

  const handleHomeClick = () => {
    setShowSupportPage(false)
    setIsMenuOpen(false)
  }

  const handleQuestionClick = async (qa: { question: string; answer: string }) => {
    setChatMessages((prev) => [...prev, { type: "user", text: qa.question }])
    setIsAiThinking(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: qa.question,
          context:
            "You are a helpful customer service assistant for Rikaab, a ride-sharing and delivery app in Mogadishu, Somalia. Rikaab offers taxi services, food delivery, shopping (Rikaab Suuq), and other on-demand services. Be helpful, friendly, and provide accurate information about Rikaab's services.",
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get AI response")
      }

      const data = await response.json()
      setChatMessages((prev) => [...prev, { type: "bot", text: data.response }])
    } catch (error) {
      console.error("Error getting AI response:", error)
      // Fallback to original static answer if API fails
      setChatMessages((prev) => [...prev, { type: "bot", text: qa.answer }])
    } finally {
      setIsAiThinking(false)
    }
  }

  const handleSendMessage = async () => {
    if (userMessage.trim()) {
      setChatMessages((prev) => [...prev, { type: "user", text: userMessage }])
      const currentMessage = userMessage
      setUserMessage("")
      setIsAiThinking(true)

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: currentMessage,
            context:
              "You are a helpful customer service assistant for Rikaab, a ride-sharing and delivery app in Mogadishu, Somalia. Rikaab offers taxi services, food delivery, shopping (Rikaab Suuq), and other on-demand services. Be helpful, friendly, and provide accurate information about Rikaab's services.",
          }),
        })

        if (!response.ok) {
          throw new Error("Failed to get AI response")
        }

        const data = await response.json()
        setChatMessages((prev) => [
          ...prev,
          {
            type: "bot",
            text: data.response,
          },
        ])
      } catch (error) {
        console.error("Error getting AI response:", error)
        // Fallback response if API fails
        setChatMessages((prev) => [
          ...prev,
          {
            type: "bot",
            text: "I apologize, but I'm having trouble processing your request right now. Please try again in a moment, or you can contact us directly at +252612422000.",
          },
        ])
      } finally {
        setIsAiThinking(false)
      }
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage()
    }
  }

  const resetChat = () => {
    setChatMessages([{ type: "bot", text: "Hello! What can I help you with today?" }])
    setUserMessage("")
    setIsAiThinking(false)
  }

  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about")
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Desktop Navigation */}
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">R</span>
                </div>
                <span className="ml-3 text-2xl font-bold text-gray-900">Rikaab</span>
              </div>

              {/* Navigation */}
              <nav className="hidden md:flex space-x-8">
                <button onClick={handleHomeClick} className="text-gray-700 hover:text-green-500 transition-colors">
                  Home
                </button>
                <button onClick={scrollToServices} className="text-gray-700 hover:text-green-500 transition-colors">
                  Service
                </button>
                <button onClick={scrollToAbout} className="text-gray-700 hover:text-green-500 transition-colors">
                  About
                </button>
                <div className="relative group">
                  <a href="#" className="text-gray-700 hover:text-green-500 transition-colors flex items-center">
                    Media
                    <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </a>
                </div>
                <button
                  onClick={handleSupportClick}
                  className={`transition-colors ${showSupportPage ? "text-green-500" : "text-gray-700 hover:text-green-500"}`}
                >
                  Support
                </button>
              </nav>

              {/* CTA Button */}
              <div className="hidden md:block">
                <Button className="bg-green-500 text-white hover:bg-green-600">Start your journey today! →</Button>
              </div>

              {/* Mobile menu button */}
              <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
              <div className="md:hidden py-4 border-t">
                <div className="flex flex-col space-y-4">
                  <button onClick={handleHomeClick} className="text-gray-700 hover:text-green-500 text-left">
                    Home
                  </button>
                  <button onClick={scrollToServices} className="text-gray-700 hover:text-green-500 text-left">
                    Service
                  </button>
                  <button onClick={scrollToAbout} className="text-gray-700 hover:text-green-500 text-left">
                    About
                  </button>
                  <a href="#" className="text-gray-700 hover:text-green-500">
                    Media
                  </a>
                  <button onClick={handleSupportClick} className="text-gray-700 hover:text-green-500 text-left">
                    Support
                  </button>
                  <Button className="bg-green-500 text-white w-full">Start your journey today!</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {showSupportPage ? (
        // Support Page Content
        <div className="min-h-screen">
          {/* Support Hero Section */}
          <section className="bg-green-600 min-h-[70vh] flex items-center relative overflow-hidden">
            <div
              className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600"
              style={{
                backgroundColor: "#059669",
                background: "linear-gradient(to bottom right, #10b981, #059669)",
              }}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="text-white text-center lg:text-left">
                  <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight text-balance text-white">
                    Get Trusted Support From Anywhere.
                  </h1>
                  <p className="text-xl mb-8 opacity-90 text-pretty text-white">
                    Connect all platforms of Rikaab to see more
                  </p>

                  {/* Social Media Icons */}
                  <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                    <a
                      href="#"
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.367-12 11.987c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                      Facebook
                    </a>
                    <a
                      href="#"
                      className="bg-pink-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-pink-700 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                      Instagram
                    </a>
                    <a
                      href="#"
                      className="bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-800 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                      LinkedIn
                    </a>
                    <a
                      href="#"
                      className="bg-blue-400 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-500 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                      </svg>
                      Twitter
                    </a>
                  </div>
                </div>

                {/* Right Content - Support Representative Image */}
                <div className="relative flex justify-center lg:justify-end">
                  <div className="relative">
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2024-08-24T09-03-20.744Z_wsaaa-2024-08-24T09-03-20.745Z-6Dk1fY8X1di8icXDsjvOx3z2fQ3zvq.png"
                      alt="Rikaab Support Representative"
                      className="w-full max-w-md rounded-2xl"
                    />

                    {/* Floating Support Icons */}
                    <div className="absolute top-10 -right-10 bg-white p-4 rounded-2xl shadow-lg">
                      <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                    </div>

                    <div className="absolute bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-lg animate-pulse">
                      <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* How can we help section */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">How can we help?</h2>

              {/* Service Categories Grid */}
              <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8">
                {/* Travel */}
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center">
                  <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <svg className="w-10 h-10 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-blue-600">Travel</h3>
                </div>

                {/* Supermarket */}
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center">
                  <div className="w-20 h-20 bg-purple-100 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <svg className="w-10 h-10 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V9a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v10z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-purple-600">Supermarket</h3>
                </div>

                {/* Delivery */}
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5H15V3C15 2.45 14.55 2 14 2H10C9.45 2 9 2.45 9 3V5H6.5C5.84 5 5.28 5.42 5.08 6.01L3 12V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V12L18.92 6.01ZM11 4H13V5H11V4ZM19 20H5V13.5L6.5 7H9V9C9 9.55 9.45 10 10 10S11 9.55 11 9V7H13V9C13 9.55 13.45 10 14 10S15 9.55 15 9V7H17.5L19 13.5V20Z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-green-600">Delivery</h3>
                </div>

                {/* Food */}
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center">
                  <div className="w-20 h-20 bg-orange-100 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <svg className="w-10 h-10 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.20-1.10-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-orange-600">Food</h3>
                </div>

                {/* Swag */}
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V9a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v10z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-green-600">Swag</h3>
                </div>

                {/* Taxi */}
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5H15V3C15 2.45 14.55 2 14 2H10C9.45 2 9 2.45 9 3V5H6.5C5.84 5 5.28 5.42 5.08 6.01L3 12V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V12L18.92 6.01ZM11 4H13V5H11V4ZM19 20H5V13.5L6.5 7H9V9C9 9.55 9.45 10 10 10S11 9.55 11 9V7H13V9C13 9.55 13.45 10 14 10S15 9.55 15 9V7H17.5L19 13.5V20Z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-green-600">Taxi</h3>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Form Section */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <div className="bg-gray-50 p-8 rounded-2xl">
                  <h3 className="text-2xl font-bold mb-2">
                    Get in <span className="text-green-500">Touch</span>
                  </h3>
                  <p className="text-gray-600 mb-6">Any question or Feedback? Just write us a message!</p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      name="name"
                      type="text"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                    <input
                      name="email"
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                    <input
                      name="phone"
                      type="tel"
                      placeholder="Phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <textarea
                      name="message"
                      placeholder="Comment..."
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                      required
                    />
                    <Button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white py-3">
                      SEND
                    </Button>
                    {status && <p className="mt-3 text-sm text-center text-gray-700">{status}</p>}
                  </form>

                  {/* Contact Info */}
                  <div className="mt-8 flex flex-wrap gap-6">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                      </svg>
                      <span className="text-sm text-green-500">+252612422000</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                      </svg>
                      <span className="text-sm text-green-500">7000</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                      </svg>
                      <span className="text-sm text-green-500">info@rikaab.com</span>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="bg-gray-200 rounded-2xl overflow-hidden"></div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        // Original Home Page Content
        <>
          {/* Hero Section */}
          <section className="bg-green-600 min-h-screen flex items-center relative overflow-hidden">
            <div
              className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600"
              style={{
                backgroundColor: "#059669",
                background: "linear-gradient(to bottom right, #10b981, #059669)",
              }}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="text-white">
                  <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight text-balance text-white">
                    One App for Everything
                  </h1>
                  <p className="text-xl mb-8 opacity-90 text-pretty text-white">
                    Ride, Food, Shopping & More! Get what you need, when you need it.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 text-lg">
                      Download App
                    </Button>
                    <Button
                      variant="outline"
                      className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 text-lg bg-transparent"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>

                {/* Right Content - Hero Image Slider */}
                <div className="relative">
                  <div className="relative z-10">
                    <img
                      src={heroImages[currentImageIndex].src || "/placeholder.svg"}
                      alt={heroImages[currentImageIndex].alt}
                      className="w-full max-w-3xl mx-auto rounded-2xl shadow-2xl transition-all duration-500"
                    />

                    <div className="flex justify-center mt-6 space-x-2">
                      {heroImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-3 h-3 rounded-full transition-colors ${
                            index === currentImageIndex ? "bg-white" : "bg-white/50"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Floating Icons */}
                  <div className="absolute top-10 -left-10 bg-white p-4 rounded-2xl shadow-lg">
                    <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7ZM9 3V4H15V3H9ZM7 6V19H17V6H7Z" />
                    </svg>
                  </div>

                  <div className="absolute top-20 -right-10 bg-white p-4 rounded-2xl shadow-lg animate-pulse">
                    <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5H15V3C15 2.45 14.55 2 14 2H10C9.45 2 9 2.45 9 3V5H6.5C5.84 5 5.28 5.42 5.08 6.01L3 12V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V12L18.92 6.01ZM11 4H13V5H11V4ZM19 20H5V13.5L6.5 7H9V9C9 9.55 9.45 10 10 10S11 9.55 11 9V7H13V9C13 9.55 13.45 10 14 10S15 9.55 15 9V7H17.5L19 13.5V20Z" />
                    </svg>
                  </div>

                  <div className="absolute bottom-10 -left-5 bg-white p-4 rounded-2xl shadow-lg">
                    <svg className="w-8 h-8 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.20-1.10-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-4xl mb-4">🚗</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">One App for Everything</h3>
                  <p className="text-gray-600">Ride, Food, Shopping & More!</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-4xl mb-4">⚡</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">Fast & Reliable</h3>
                  <p className="text-gray-600">Get What You Need, When You Need It</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-4xl mb-4">🛍️</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">Shop From Home, Delivered Fast</h3>
                  <p className="text-gray-600">Stay Comfortable, We'll Handle the Rest</p>
                </div>
              </div>
            </div>
          </section>

          {/* Detailed Services Section */}
          <section id="services" className="relative">
            {/* Services Hero Section */}
            <div
              className="relative py-32 bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 128, 128, 0.8), rgba(0, 100, 100, 0.9)), url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2024-09-01T09-30-03.874Z_sercc-2024-09-01T09-30-03.875Z.jpg-qU4natsQigFeZd3KcsnGAaXCdKhf0Y.jpeg')`,
              }}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Floating Service Icons */}
                <div className="absolute top-20 left-20 bg-white p-3 rounded-full shadow-lg animate-bounce">
                  <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7ZM9 3V4H15V3H9ZM7 6V19H17V6H7Z" />
                  </svg>
                </div>

                <div className="absolute top-32 right-32 bg-white p-3 rounded-full shadow-lg animate-pulse">
                  <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.57 8H17V6.18C17 4.43 15.57 3 13.82 3H10.18C8.43 3 7 4.43 7 6.18V8H5.43C4.63 8 4 8.63 4 9.43V19.57C4 20.37 4.63 21 5.43 21H18.57C19.37 21 20 20.37 20 19.57V9.43C20 8.63 19.37 8 18.57 8ZM11 4H13V5H11V4ZM19 20H5V13.5L6.5 7H9V9C9 9.55 9.45 10 10 10S11 9.55 11 9V7H13V9C13 9.55 13.45 10 14 10S15 9.55 15 9V7H17.5L19 13.5V20Z" />
                  </svg>
                </div>

                <div className="absolute bottom-20 left-32 bg-white p-3 rounded-full shadow-lg animate-bounce delay-300">
                  <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                  </svg>
                </div>

                <div className="relative z-10">
                  <h1 className="text-5xl lg:text-6xl font-bold mb-6 text-white text-balance">Our Services</h1>
                  <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">Rikaab is the all-in-one mobility app.</p>

                  {/* App Store Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <a href="#" className="inline-block">
                      <img
                        src="/placeholder.svg?height=60&width=200&text=Google+Play"
                        alt="Download on Google Play"
                        className="h-14 w-auto bg-white rounded-lg"
                      />
                    </a>
                    <a href="#" className="inline-block">
                      <img
                        src="/placeholder.svg?height=60&width=200&text=App+Store"
                        alt="Download on App Store"
                        className="h-14 w-auto bg-white rounded-lg"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Driver Benefits Section */}
            <div className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-bold mb-6 text-gray-900">Rikaab Driver Benefits</h2>
                <p className="text-lg text-gray-600 mb-16 max-w-4xl mx-auto">
                  At Rikaab, we value our drivers as essential partners in our mission to deliver exceptional service
                  and convenience to our customers. We are committed to creating an environment where our drivers thrive
                  professionally and personally.
                </p>

                {/* Service Cards Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Rikaab Taxi */}
                  <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border">
                    <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                      <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5H15V3C15 2.45 14.55 2 14 2H10C9.45 2 9 2.45 9 3V5H6.5C5.84 5 5.28 5.42 5.08 6.01L3 12V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V12L18.92 6.01ZM11 4H13V5H11V4ZM19 20H5V13.5L6.5 7H9V9C9 9.55 9.45 10 10 10S11 9.55 11 9V7H13V9C13 9.55 13.45 10 14 10S15 9.55 15 9V7H17.5L19 13.5V20Z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-gray-900">Rikaab Taxi</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      With our user-friendly app, you can book a taxi in seconds. Whether you're commuting to work or
                      exploring the city, our service ensures a hassle-free experience.
                    </p>
                  </div>

                  {/* Rikaab Suuq */}
                  <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border">
                    <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                      <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V9a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v10z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-gray-900">Rikaab Suuq</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Whether you're looking for casual wear, formal attire, or accessories, Rikaab offers a variety of
                      choices to match your style.
                    </p>
                  </div>

                  {/* Food */}
                  <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border">
                    <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                      <svg className="w-10 h-10 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.20-1.10-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-gray-900">Food</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Explore a diverse selection of local restaurants and international cuisines, all available for
                      delivery. Browse menus, customize your orders, and track delivery with just a few clicks on our
                      app.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* About Us Section */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="relative">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2024-08-13T09-46-23.255Z_wy-2024-08-13T09-46-23.255Z-ONxptiZEgmyMXs4lDTmJFez8py5q9L.png"
                    alt="Rikaab Customer Service Team"
                    className="w-full rounded-2xl shadow-2xl"
                  />
                  <div className="absolute bottom-4 left-4 bg-green-600 text-white px-4 py-2 rounded-lg">
                    <span className="text-sm font-semibold">100% Verified Assistant</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-green-600 font-semibold mb-2">WHY US</div>
                  <h2 className="text-4xl font-bold mb-6 text-gray-900">Why Choose Our Services</h2>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    Rikaab is a Super App revolutionizing on-demand services in Mogadishu, offering seamless solutions
                    for rides, food delivery, quick deliveries, and e-commerce. Since its launch, Rikaab has garnered
                    the trust of over 100,000 clients, who rely on our services daily. Our platform empowers the Somali
                    community by creating flexible job opportunities for more than 5,000 individuals, allowing them to
                    work on their terms as drivers or delivery personnel. Rikaab is committed to continuously innovating
                    and building new technological infrastructure that will positively impact the region, enhancing the
                    quality of life for the Somali people.
                  </p>

                  {/* Expandable Features */}
                  <div className="space-y-4">
                    <div className="border border-green-200 rounded-lg">
                      <button className="w-full flex items-center justify-between p-4 text-left hover:bg-green-50 transition-colors">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                            <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="font-semibold text-gray-900">Reliable Services</span>
                        </div>
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>

                    <div className="border border-green-200 rounded-lg">
                      <button className="w-full flex items-center justify-between p-4 text-left hover:bg-green-50 transition-colors">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                            <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                          </div>
                          <span className="font-semibold text-gray-900">High-Level Professionals</span>
                        </div>
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>

                    <div className="border border-green-200 rounded-lg">
                      <button className="w-full flex items-center justify-between p-4 text-left hover:bg-green-50 transition-colors">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                            <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                          </div>
                          <span className="font-semibold text-gray-900">Adaptability</span>
                        </div>
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Hero Section */}
              <div className="text-center mb-16">
                <h2 className="text-5xl font-bold mb-6 text-gray-900">About Rikaab</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Transforming Somalia's transportation and delivery landscape through innovative technology and
                  exceptional service.
                </p>
              </div>

              {/* Main Content Grid */}
              <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
                {/* Left Content */}
                <div>
                  <div className="mb-8">
                    <h3 className="text-3xl font-bold mb-4 text-gray-900">Our Mission</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      At Rikaab, we're revolutionizing on-demand services in Mogadishu and beyond. Our comprehensive
                      platform seamlessly integrates rides, food delivery, shopping, and logistics into one powerful
                      application, making life easier for thousands of Somali families every day.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      We believe in empowering our community by creating sustainable employment opportunities while
                      delivering world-class service that meets the unique needs of our market.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-6 bg-green-50 rounded-xl">
                      <div className="text-3xl font-bold text-green-600 mb-2">100K+</div>
                      <div className="text-sm text-gray-600">Satisfied Customers</div>
                    </div>
                    <div className="text-center p-6 bg-green-50 rounded-xl">
                      <div className="text-3xl font-bold text-green-600 mb-2">5K+</div>
                      <div className="text-sm text-gray-600">Active Drivers</div>
                    </div>
                  </div>
                </div>

                {/* Right Content - Hero Image */}
                <div className="relative">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2024-08-13T09-46-23.255Z_wy-2024-08-13T09-46-23.255Z-ONxptiZEgmyMXs4lDTmJFez8py5q9L.png"
                    alt="Rikaab Professional Team"
                    className="w-full rounded-2xl shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-6 rounded-xl shadow-lg">
                    <div className="text-2xl font-bold">24/7</div>
                    <div className="text-sm opacity-90">Customer Support</div>
                  </div>
                </div>
              </div>

              {/* Values Section */}
              <div className="mb-20">
                <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">Our Core Values</h3>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center p-8 bg-gray-50 rounded-2xl">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold mb-4 text-gray-900">Reliability</h4>
                    <p className="text-gray-600">Consistent, dependable service you can count on, every single time.</p>
                  </div>

                  <div className="text-center p-8 bg-gray-50 rounded-2xl">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold mb-4 text-gray-900">Innovation</h4>
                    <p className="text-gray-600">Cutting-edge technology solutions tailored for the Somali market.</p>
                  </div>

                  <div className="text-center p-8 bg-gray-50 rounded-2xl">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold mb-4 text-gray-900">Excellence</h4>
                    <p className="text-gray-600">Committed to delivering the highest quality service standards.</p>
                  </div>
                </div>
              </div>

              {/* Impact Section */}
              <div className="bg-green-600 rounded-3xl p-12 text-white text-center">
                <h3 className="text-3xl font-bold mb-6">Our Impact on Somalia</h3>
                <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
                  Since our launch, Rikaab has become more than just an app – we're a catalyst for economic growth, job
                  creation, and technological advancement in Somalia.
                </p>
                <div className="grid md:grid-cols-4 gap-8">
                  <div>
                    <div className="text-4xl font-bold mb-2">100K+</div>
                    <div className="text-sm opacity-80">Daily Transactions</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-2">5K+</div>
                    <div className="text-sm opacity-80">Jobs Created</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-2">50+</div>
                    <div className="text-sm opacity-80">Partner Restaurants</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-2">24/7</div>
                    <div className="text-sm opacity-80">Service Availability</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-teal-700 text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-5 gap-8">
                {/* Logo and QR Code */}
                <div className="md:col-span-1">
                  <div className="flex flex-col items-start">
                    <h3 className="text-2xl font-bold text-green-400 mb-4">RIKAAB</h3>
                    <div className="bg-white p-3 rounded-lg">
                      <img
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dSA19HWfMFLnvOgSdpEzYajf6PVnN1.png"
                        alt="Rikaab QR Code"
                        className="w-24 h-24"
                      />
                    </div>
                  </div>
                </div>

                {/* Resources */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Resources</h3>
                  <ul className="space-y-2">
                    <li>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors">
                        Courier
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors">
                        Driver
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors">
                        Restaurant Owner
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Company */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Company</h3>
                  <ul className="space-y-2">
                    <li>
                      <button
                        onClick={handleHomeClick}
                        className="text-gray-300 hover:text-white transition-colors text-left"
                      >
                        Home
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={scrollToServices}
                        className="text-gray-300 hover:text-white transition-colors text-left"
                      >
                        Service
                      </button>
                    </li>
                    <li>
                      <a href="/about" className="text-gray-300 hover:text-white transition-colors">
                        About
                      </a>
                    </li>
                    <li>
                      <button
                        onClick={handleSupportClick}
                        className="text-gray-300 hover:text-white transition-colors text-left"
                      >
                        Support
                      </button>
                    </li>
                    <li>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors">
                        Blogs
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Quick Links */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                  <ul className="space-y-2">
                    <li>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors">
                        Food
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors">
                        Supermarket
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors">
                        Suuq
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Follow Us */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    <a href="#" className="text-gray-300 hover:text-white transition-colors">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.367-12 11.987c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </a>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z" />
                      </svg>
                    </a>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              <div className="border-t border-teal-600 mt-12 pt-8 text-center">
                <p className="text-gray-300">© 2024 Rikaab, All Rights Reserved.</p>
              </div>
            </div>
          </footer>
        </>
      )}

      {/* Chatbot Toggle Button */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 z-50"
      >
        {isChatOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        )}
      </button>

      {/* Chatbot Window */}
      {isChatOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border z-50 flex flex-col">
          {/* Chat Header */}
          <div className="bg-green-500 text-white p-4 rounded-t-2xl flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Rikaab Chatbot</h3>
              <p className="text-sm opacity-90">How can we help you?</p>
            </div>
            <button onClick={resetChat} className="text-white hover:text-gray-200 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {chatMessages.map((message, index) => (
              <div key={index} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.type === "user" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-800"
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}

            {isAiThinking && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-2xl">
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-500"></div>
                    <p className="text-sm text-gray-600">Rikaab Bot is thinking...</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Chat Input - Always Available */}
          <div className="p-4 border-t">
            <div className="space-y-2 max-h-32 overflow-y-auto mb-4">
              {predefinedQuestions.map((qa, index) => (
                <button
                  key={index}
                  onClick={() => handleQuestionClick(qa)}
                  className="w-full text-left p-2 text-sm bg-white hover:bg-green-50 border border-gray-200 rounded-lg transition-colors"
                >
                  {qa.question}
                </button>
              ))}
            </div>

            <div className="flex space-x-2">
              <input
                type="text"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                disabled={isAiThinking}
                className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
              />
              <button
                onClick={handleSendMessage}
                disabled={isAiThinking || !userMessage.trim()}
                className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 transition-colors disabled:bg-gray-400"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
