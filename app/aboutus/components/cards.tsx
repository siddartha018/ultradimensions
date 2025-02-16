"use client";

import { MapPin, Mail, Phone, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-6 py-16 max-w-5xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-semibold bg-gradient-to-r from-gray-900 to-gray-700 text-transparent bg-clip-text dark:from-gray-100 dark:to-gray-300 mb-4">
          Contact Us
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-lg mx-auto">
          Reach out to our team. We’d love to hear from you.
        </p>
      </div>

      <div className="flex justify-center mb-12">
        <Card className="w-full md:w-3/4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 shadow-xl rounded-xl border-0">
          <CardContent className="p-6">
            <div className="relative w-full h-64 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://www.northropgrumman.com/_next/image?url=https%3A%2F%2Fcdn.northropgrumman.com%2F-%2Fmedia%2Fwp-content%2Fuploads%2FDigital-Transformation-UAV-banner%2FAI-Hero%2FDigital-Transformation-Artificial-Intelligence.jpg%3Fh%3D1000%26iar%3D0%26w%3D2000%26rev%3D4ee20d40adcd405ea26dacbf1aa74802&w=1920&q=100"
                alt="Office Image"
                layout="fill"
                objectFit="cover"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {[{ icon: MapPin, title: "Location", content: "Plot No.2B.3, Visakhapatnam-531163" },
          { icon: Mail, title: "Email", content: "info@ultradimensions.com" },
          { icon: Phone, title: "Phone", content: "08933-293333\n+91-08933-293666" }
        ].map((item, index) => (
          <Card key={index} className="bg-white/80 dark:bg-gray-900/80 shadow-lg rounded-lg p-6 border-0">
            <CardContent className="flex items-center gap-4">
              <item.icon className="h-6 w-6 text-gray-900 dark:text-gray-100" />
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm whitespace-pre-line">{item.content}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="h-96 rounded-xl overflow-hidden shadow-xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.3861247559604!2d83.3235!3d17.8234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDQ5JzM0LjIiTiA4M8KwMTknMjQuNiJF!5e0!3m2!1sen!2sin!4v1635134844559!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          />
        </div>

        <div className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 p-8 rounded-xl shadow-xl">
          <h2 className="text-2xl font-medium text-gray-900 dark:text-gray-100 mb-6">
            Send a Message
          </h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[{ label: "Name", type: "text", placeholder: "Your name" },
                { label: "Email", type: "email", placeholder: "your@email.com", required: true }
              ].map((field, index) => (
                <div key={index}>
                  <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {field.label} {field.required && <span className="text-blue-500">*</span>}
                  </label>
                  <Input 
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full bg-white/60 dark:bg-gray-800/60 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm" 
                  />
                </div>
              ))}
            </div>
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Phone *</label>
              <Input 
                type="tel"
                placeholder="Your phone number"
                className="w-full bg-white/60 dark:bg-gray-800/60 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm" 
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Message</label>
              <Textarea 
                placeholder="Your message"
                className="w-full h-28 bg-white/60 dark:bg-gray-800/60 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm"
              />
            </div>
            <Button className="w-full bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-400 text-white dark:text-gray-900 rounded-lg shadow-lg">
              <Send className="w-5 h-5 mr-2" /> Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
