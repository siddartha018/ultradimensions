"use client"

import { MapPin, Mail, Phone, Send } from "lucide-react"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function ContactPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        damping: 20
      }
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-medium text-gray-800 dark:text-gray-200 mb-3">Contact Us</h1>
        <p className="text-gray-600 dark:text-gray-400 text-base max-w-xl mx-auto">
          Get in touch with our team. We are here to help and answer any questions you may have.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {[
          {
            icon: MapPin,
            title: "Location",
            content: "Plot No.2B.3, Near IIM, IT - Gambheeram, Anandapuram (M), Visakhapatnam-531163"
          },
          {
            icon: Mail,
            title: "Email",
            content: "info@ultradimensions.com"
          },
          {
            icon: Phone,
            title: "Phone",
            content: "08933-293333\n08933-293555\n+91-08933-293666"
          }
        ].map((item, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card className="h-full bg-white/80 dark:bg-gray-900/80 backdrop-blur border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <item.icon className="h-5 w-5 text-gray-800 dark:text-gray-200" />
                  <h3 className="text-base font-medium text-gray-800 dark:text-gray-200">
                    {item.title}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm whitespace-pre-line">
                  {item.content}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="h-[400px] rounded-lg overflow-hidden shadow-md"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.3861247559604!2d83.3235!3d17.8234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDQ5JzM0LjIiTiA4M8KwMTknMjQuNiJF!5e0!3m2!1sen!2sin!4v1635134844559!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            className="grayscale hover:grayscale-0 transition-all duration-300"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur p-8 rounded-lg shadow-md">
            <h2 className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-6">
              Send a Message
            </h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: "Name", type: "text", placeholder: "Your name" },
                  { label: "Email", type: "email", placeholder: "your@email.com", required: true }
                ].map((field, index) => (
                  <div key={index}>
                    <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {field.label}
                      {field.required && <span className="text-blue-500 ml-1">*</span>}
                    </label>
                    <Input 
                      type={field.type}
                      placeholder={field.placeholder}
                      className="w-full bg-white/50 dark:bg-gray-800/50" 
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Phone<span className="text-blue-500 ml-1">*</span>
                </label>
                <Input 
                  type="tel"
                  placeholder="Your phone number"
                  className="w-full bg-white/50 dark:bg-gray-800/50"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Message
                </label>
                <Textarea 
                  placeholder="Your message"
                  className="w-full h-32 bg-white/50 dark:bg-gray-800/50"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}