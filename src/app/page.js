"use client"; 
import React from "react";
import Navbar from "./components/navbar";
import Link from "next/link";

export default function ProfessionalStayFlexLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const features = [
    {
      title: "Simple Property Listing",
      description:
        "Add your property in minutes with our streamlined interface. Upload photos, set details, and go live instantly.",
      icon: "⚡",
    },
    {
      title: "Premium Gallery Experience",
      description:
        "Showcase properties with high-quality image galleries and detailed descriptions that convert browsers to bookers.",
      icon: "🎨",
    },
    {
      title: "Enterprise-Ready Platform",
      description:
        "Built for scale with future-ready architecture supporting advanced bookings, analytics, and payment processing.",
      icon: "🚀",
    },
  ];

  const testimonials = [
    {
      text: "StayFlex streamlined our property management process. What used to take hours now takes minutes.",
      author: "Ananya Sharma",
      role: "Property Owner",
      company: "Urban Stays",
      rating: 5,
    },
    {
      text: "The browsing experience is exceptional. Clean interface, fast loading, and exactly what we needed.",
      author: "Kiran Patel",
      role: "Travel Coordinator",
      company: "TechCorp",
      rating: 5,
    },
    {
      text: "Perfect solution for our short-term rental business. Professional, reliable, and user-friendly.",
      author: "Priya Singh",
      role: "Real Estate Manager",
      company: "Metro Properties",
      rating: 5,
    },
  ];

  const stats = [
    { number: "5,000+", label: "Properties Listed" },
    { number: "50,000+", label: "Satisfied Users" },
    { number: "98%", label: "Customer Satisfaction" },
    { number: "24/7", label: "Support Available" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      

      {/* Hero Section */}
      <section className="px-4 pt-16 pb-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Find or List Stays
              <span className="block text-blue-600">with Professional Ease</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              A modern, enterprise-grade platform connecting property owners with
              renters through intuitive design and powerful functionality.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/owner" className="group px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
                I&apos;m an Owner ➡
              </Link>
              <Link href="/renter" className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors">
                I&apos;m a Renter
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">🛡 Enterprise Security</div>
              <div className="flex items-center gap-2">✔ 99.9% Uptime</div>
              <div className="flex items-center gap-2">👥 50K+ Users</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose StayFlex
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built for professionals who demand reliability, efficiency, and
              results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="px-4 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by property professionals across the industry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
              >
                <div className="flex items-center mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-6 leading-relaxed">
                  &quot;{testimonial.text}&quot;
                </blockquote>
                <div className="border-t border-gray-200 pt-4">
                  <div className="font-semibold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-blue-600">
                    {testimonial.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
<section className="px-4 py-20 bg-gray-50" id="contact">
  <div className="max-w-4xl mx-auto">
    <h2 className="text-4xl font-bold text-center text-gray-800 mb-6">
      Get in Touch
    </h2>
    <p className="text-center text-gray-600 mb-12">
      Have questions or want to collaborate? Fill out the form below and we’ll get back to you.
    </p>
    <form className="grid grid-cols-1 gap-6 bg-white p-8 rounded-2xl shadow-lg">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          Name
        </label>
        <input
          type="text"
          id="name"
          placeholder="Your Name"
          className="mt-2 w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          id="email"
          placeholder="you@example.com"
          className="mt-2 w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700">
          Message
        </label>
        <textarea
          id="message"
          rows="5"
          placeholder="Write your message..."
          className="mt-2 w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
      >
        Send Message
      </button>
    </form>
  </div>
</section>


      {/* Footer */}
      <footer className="px-4 py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">S</span>
                </div>
                <span className="text-xl font-bold">StayFlex</span>
              </div>
              <p className="text-gray-400 max-w-md">
                Professional rental platform designed for modern property
                management and seamless guest experiences.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    For Owners
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    For Renters
                  </a>
                </li>
                
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
                
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} StayFlex. All rights reserved.
            </p>
            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <a
                href="#"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
