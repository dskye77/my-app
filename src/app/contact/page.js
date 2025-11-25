// app/contact/page.jsx

"use client";

import Link from "next/link";
import { Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-5xl md:text-6xl font-bold text-center mb-4">
          Get in Touch
        </h1>
        <p className="text-center text-xl text-gray-600 dark:text-gray-400 mb-12">
          We reply fast — usually within a few hours
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold text-lg mb-2">Email</h3>
              <a
                href="mailto:dskyle77@gadgetzone.com"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                dskyle77@gmail.com
              </a>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">WhatsApp / Call</h3>
              <a
                href="tel:+2348161592059"
                className="text-blue-600 dark:text-blue-400 hover:underline block"
              >
                +234 816 159 2059
              </a>
              <p className="text-sm text-gray-500 mt-1">
                10 AM – 8 PM • 7 days a week
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">Live Chat</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Click the chat bubble bottom-right → we’re online now
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="How can we help you?"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-medium rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2 disabled:opacity-70"
              >
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Footer Link */}
        <div className="text-center mt-16">
          <Link
            href="/"
            className="text-gray-600 dark:text-gray-400 hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
