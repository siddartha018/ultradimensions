"use client"

import {  Send } from "lucide-react"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function ApplyForm() {
  const formVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 70
      }
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left side image */}
        <div className="relative h-[400px] rounded-2xl overflow-hidden">
          <Image
            src="/handshake.jpg" 
            alt="Join Our Team"
            fill
            className="object-cover"
          />
        </div>

        {/* Right side form */}
        <motion.div
          variants={formVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="bg-white p-10 rounded-2xl shadow-2xl">
            <h2 className="text-4xl font-bold text-red-600 mb-8">
              JOIN OUR TEAM
            </h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                  <Input 
                    required
                    placeholder="John Doe"
                    className="w-full border-2 border-gray-200 focus:border-red-500 rounded-lg p-3"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <Input 
                    required
                    type="email"
                    placeholder="john@example.com"
                    className="w-full border-2 border-gray-200 focus:border-red-500 rounded-lg p-3"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                  <Input 
                    required
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full border-2 border-gray-200 focus:border-red-500 rounded-lg p-3"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Position Applied For *</label>
                  <Input 
                    required
                    placeholder="Software Engineer"
                    className="w-full border-2 border-gray-200 focus:border-red-500 rounded-lg p-3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Upload Resume *</label>
                <Input
                  required 
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="w-full border-2 border-gray-200 focus:border-red-500 rounded-lg p-3"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cover Letter</label>
                <Textarea
                  placeholder="Tell us why you'd be a great fit..."
                  className="w-full min-h-[200px] border-2 border-gray-200 focus:border-red-500 rounded-lg p-3"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send className="h-5 w-5" />
                Submit Application
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
