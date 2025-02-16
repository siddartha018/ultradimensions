"use client";
import { Send } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function ApplyForm() {
  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left side image */}
        <div className="relative h-[500px] rounded-lg overflow-hidden shadow-md">
          <Image
            src="https://www.northropgrumman.com/_next/image?url=https%3A%2F%2Fcdn.northropgrumman.com%2F-%2Fmedia%2Fglobal-presence%2Fngc-in-australia-capabilities-card.jpg%3Fh%3D500%26iar%3D0%26w%3D600%26rev%3Dbda93bc963634123bea3e6d11e5a10e9&w=640&q=100"
            alt="Join Our Team"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent">
            <div className="absolute bottom-0 p-8">
              <h1 className="text-3xl font-medium text-gray-200 mb-2 tracking-tight">Join Our Team</h1>
              <p className="text-gray-300 font-medium">Be part of our journey</p>
            </div>
          </div>
        </div>

        {/* Right side form */}
        <motion.div
          variants={formVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur p-8 rounded-lg shadow-md">
            <h2 className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-6">
              Apply Now
            </h2>

            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: "Full Name", type: "text", placeholder: "Your name", required: true },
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: "Phone", type: "tel", placeholder: "Your phone number", required: true },
                  { label: "Position", type: "text", placeholder: "Position applying for", required: true }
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
                  Resume<span className="text-blue-500 ml-1">*</span>
                </label>
                <Input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="w-full bg-white/50 dark:bg-gray-800/50"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Cover Letter
                </label>
                <Textarea 
                  placeholder="Tell us about yourself..."
                  className="w-full h-32 bg-white/50 dark:bg-gray-800/50"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" />
                <span>Submit Application</span>
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}