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
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    },
    hover: {
      scale: 1.05,
      transition: { type: "spring", stiffness: 400 }
    }
  }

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
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Address Card */}
        <motion.div variants={itemVariants} whileHover="hover">
          <Card className="text-center p-8 bg-gradient-to-br from-white to-gray-50 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardContent className="pt-6">
              <motion.div 
                className="flex justify-center mb-6"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <div className="bg-gradient-to-r from-red-500 to-red-600 p-5 rounded-full shadow-lg">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
              </motion.div>
              <h3 className="text-2xl font-bold text-red-500 mb-4">ADDRESS</h3>
              <p className="text-gray-700 leading-relaxed">
                Plot No.2B.3,
                <br />
                Near IIM , IT - Gambheeram,
                <br />
                Anandapuram (M) ,Visakhapatnam-531163
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Email Card */}
        <motion.div variants={itemVariants} whileHover="hover">
          <Card className="text-center p-8 bg-gradient-to-br from-white to-gray-50 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardContent className="pt-6">
              <motion.div 
                className="flex justify-center mb-6"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <div className="bg-gradient-to-r from-red-500 to-red-600 p-5 rounded-full shadow-lg">
                  <Mail className="h-8 w-8 text-white" />
                </div>
              </motion.div>
              <h3 className="text-2xl font-bold text-red-500 mb-4">EMAIL</h3>
              <p className="text-gray-700">info@ultradimensions.com</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Phone Card */}
        <motion.div variants={itemVariants} whileHover="hover">
          <Card className="text-center p-8 bg-gradient-to-br from-white to-gray-50 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardContent className="pt-6">
              <motion.div 
                className="flex justify-center mb-6"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <div className="bg-gradient-to-r from-red-500 to-red-600 p-5 rounded-full shadow-lg">
                  <Phone className="h-8 w-8 text-white" />
                </div>
              </motion.div>
              <h3 className="text-2xl font-bold text-red-500 mb-4">PHONE</h3>
              <p className="text-gray-700 leading-relaxed">
                Phone: 08933-293333
                <br />
                Office Fax: 08933-293555
                <br />
                Phone:+91-08933-293666/293666/293888
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Map */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 50 }}
          className="w-full h-[600px] rounded-2xl overflow-hidden shadow-2xl"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.3861247559604!2d83.3235!3d17.8234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDQ5JzM0LjIiTiA4M8KwMTknMjQuNiJF!5e0!3m2!1sen!2sin!4v1635134844559!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          />
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          variants={formVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="bg-white p-10 rounded-2xl shadow-2xl">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-8 text-center">
              Get In Touch With Us
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div whileHover={{ scale: 1.02 }}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                  <Input 
                    placeholder="John Doe" 
                    className="w-full border-2 border-gray-200 focus:border-red-500 rounded-lg p-3" 
                  />
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Email<span className="text-red-500">*</span>
                  </label>
                  <Input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full border-2 border-gray-200 focus:border-red-500 rounded-lg p-3" 
                  />
                </motion.div>
              </div>
              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number<span className="text-red-500">*</span>
                </label>
                <Input 
                  type="tel" 
                  placeholder="+1 (555) 000-0000" 
                  className="w-full border-2 border-gray-200 focus:border-red-500 rounded-lg p-3" 
                />
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                <Textarea 
                  placeholder="Your message here..." 
                  className="w-full min-h-[200px] border-2 border-gray-200 focus:border-red-500 rounded-lg p-3" 
                />
              </motion.div>
              <div className="space-y-4">
                <div className="g-recaptcha" data-sitekey="your-site-key"></div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Send className="h-5 w-5" />
                    Send Message
                  </Button>
                </motion.div>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
