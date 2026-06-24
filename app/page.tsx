'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  Building, 
  Landmark, 
  Smartphone, 
  Users, 
  ArrowRight, 
  Mail, 
  ShieldCheck, 
  TrendingUp, 
  Cpu
} from 'lucide-react';
import Image from 'next/image';

export default function CampaignPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <span className="font-serif text-2xl font-bold text-blue-950 tracking-tight">
                BYNUM <span className="text-amber-600">FOR MAYOR</span>
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-slate-600 hover:text-blue-900 font-medium transition-colors">About</a>
              <a href="#platform" className="text-slate-600 hover:text-blue-900 font-medium transition-colors">Platform</a>
              <a href="#vision" className="text-slate-600 hover:text-blue-900 font-medium transition-colors">Vision</a>
            </div>
            <div className="flex items-center">
              <a 
                href="mailto:Justinian@bynumformayor.com"
                className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-full text-white bg-blue-900 hover:bg-blue-800 transition-colors shadow-sm"
              >
                Join the Campaign
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2070&auto=format&fit=crop"
            alt="Cityscape"
            fill
            className="object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/80 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24 pb-32 lg:pt-36 lg:pb-40">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-900/50 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 border border-blue-700">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-medium text-blue-100">Modernizing Sanford&apos;s Future</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif font-bold tracking-tight mb-6 leading-tight">
              Responsible AI for a <span className="text-amber-500">Prosperous</span> Sanford.
            </h1>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl leading-relaxed">
              I&apos;m Justinian Bynum. As an AI Architect, I am running for Mayor to oversee the responsible adoption of artificial intelligence to optimize city services and empower all 68,000 residents.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#vision"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full text-blue-950 bg-amber-500 hover:bg-amber-400 transition-colors shadow-lg"
              >
                Explore the Vision <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2062&auto=format&fit=crop"
                alt="Justinian Bynum"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-amber-400 font-bold tracking-wider uppercase text-sm mb-1">Meet The Candidate</p>
                <h3 className="text-white text-3xl font-serif font-bold">Justinian Bynum</h3>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-4xl font-serif font-bold text-blue-950 mb-6">
                The Architect of Sanford&apos;s Tomorrow
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Named with a nod to the Byzantine ruler of Constantinople known for his transformative governance, I bring a vision of structural innovation to Sanford. 
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                My background is built on a strong foundation in <strong className="text-blue-950">Commercial Real Estate</strong>, <strong className="text-blue-950">Fintech</strong>, and <strong className="text-blue-950">Non-Profit leadership</strong>. Now, as an <strong className="text-blue-950">AI Architect</strong>, I bridge the gap between traditional community values and next-generation technology.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <Building className="w-6 h-6 text-blue-900" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-blue-950 mb-1">Commercial Real Estate</h4>
                    <p className="text-slate-600">Developing sustainable, smart infrastructure that benefits local businesses and families.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-blue-900" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-blue-950 mb-1">Fintech & Economics</h4>
                    <p className="text-slate-600">Driving economic prosperity through modern financial tools and transparent municipal budgeting.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <Landmark className="w-6 h-6 text-blue-900" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-blue-950 mb-1">Non-Profit Leadership</h4>
                    <p className="text-slate-600">A proven track record of community service, ensuring no resident is left behind in our progress.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision / Platform Section */}
      <section id="platform" className="py-20 lg:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold text-blue-950 mb-4">Responsible AI for Sanford</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-16">
            We stand at the threshold of a new era. By shepherding our local government into the age of artificial intelligence, we can optimize services, reduce waste, and build a more responsive city.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-left"
            >
              <Cpu className="w-10 h-10 text-amber-500 mb-6" />
              <h3 className="text-2xl font-bold text-blue-950 mb-3">Service Optimization</h3>
              <p className="text-slate-600">Deploying smart algorithms to streamline traffic flow, improve waste management, and allocate emergency resources faster than ever.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-left"
            >
              <ShieldCheck className="w-10 h-10 text-amber-500 mb-6" />
              <h3 className="text-2xl font-bold text-blue-950 mb-3">Responsible Adoption</h3>
              <p className="text-slate-600">Implementing strict ethical frameworks and transparency boards so that AI works for the citizens, protecting privacy and preventing bias.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-left"
            >
              <Users className="w-10 h-10 text-amber-500 mb-6" />
              <h3 className="text-2xl font-bold text-blue-950 mb-3">Prosperous Future</h3>
              <p className="text-slate-600">Attracting tech investments and creating future-proof jobs, ensuring Sanford remains economically resilient in the 21st century.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Civic App Highlight */}
      <section id="vision" className="py-20 lg:py-32 bg-blue-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-900 rounded-full blur-3xl opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 bg-blue-900 rounded-full px-4 py-1.5 mb-6">
                <Smartphone className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-medium">The 68,000 Residents Initiative</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
                Direct Democracy in Your Pocket.
              </h2>
              <p className="text-xl text-blue-100 mb-6 leading-relaxed">
                Modernizing local governance means giving you a voice. We are developing an intuitive mobile app designed to get all 68,000 residents of Sanford actively involved.
              </p>
              <ul className="space-y-4 mb-8 text-blue-100">
                <li className="flex items-start">
                  <ArrowRight className="w-6 h-6 text-amber-500 mr-3 flex-shrink-0" />
                  <span>Vote on local civic projects and community grants directly from your phone.</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="w-6 h-6 text-amber-500 mr-3 flex-shrink-0" />
                  <span>Report infrastructure issues with AI-assisted photo recognition for faster repairs.</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="w-6 h-6 text-amber-500 mr-3 flex-shrink-0" />
                  <span>Engage in transparent decision-making with real-time budget tracking.</span>
                </li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px] flex items-center justify-center"
            >
              <div className="relative w-72 h-[580px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden">
                {/* Simulated App UI */}
                <div className="absolute inset-0 bg-slate-50 flex flex-col">
                  <div className="bg-blue-950 text-white p-6 pt-10 pb-6 rounded-b-3xl shadow-md">
                    <p className="text-sm text-blue-200">Welcome to Sanford Civic</p>
                    <h4 className="text-2xl font-serif font-bold">Have Your Say</h4>
                  </div>
                  <div className="p-4 flex-1 overflow-y-auto space-y-4">
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                      <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-md mb-2 inline-block">Active Vote</span>
                      <h5 className="font-bold text-slate-800">Downtown Park Renovation</h5>
                      <p className="text-xs text-slate-500 mt-1 mb-3">Choose the layout for the new park space.</p>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 w-3/4"></div>
                      </div>
                      <p className="text-[10px] text-right text-slate-400 mt-1">75% Participation</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md mb-2 inline-block">Report Issue</span>
                      <h5 className="font-bold text-slate-800">Pothole on Main St.</h5>
                      <p className="text-xs text-slate-500 mt-1">Status: Scheduled for repair tomorrow.</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md mb-2 inline-block">Budget Transparency</span>
                      <h5 className="font-bold text-slate-800">Q3 Municipal Spending</h5>
                      <p className="text-xs text-slate-500 mt-1">View the breakdown of tax allocations.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA / Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center border-b border-slate-800 pb-12 mb-8">
            <div>
              <h3 className="text-3xl font-serif font-bold text-white mb-4">Ready to build the future?</h3>
              <p className="text-lg">Join Justinian in making Sanford a beacon of modern, responsible governance.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 md:justify-end">
              <a href="mailto:Justinian@bynumformayor.com" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-blue-950 bg-amber-500 hover:bg-amber-400 transition-colors">
                <Mail className="w-5 h-5 mr-2" />
                Contact the Campaign
              </a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; {new Date().getFullYear()} Justinian Bynum for Mayor. All rights reserved.</p>
            <div className="flex items-center mt-4 md:mt-0 space-x-2">
              <span>Contact:</span>
              <a href="mailto:Justinian@bynumformayor.com" className="text-white hover:text-amber-400 transition-colors">Justinian@bynumformayor.com</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
