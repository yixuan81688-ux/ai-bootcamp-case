'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MessageCircle } from 'lucide-react'

export default function About() {
  const [showWechat, setShowWechat] = useState(false);
  return (
    <section className="pt-32 pb-24 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto px-8">
        {/* Top Bento Layout */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Left Column: Emotional & Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl font-serif font-medium leading-tight mb-8 tracking-wide">
              Say Hello ✦
            </h1>
            
            <div className="text-lg text-stone-600 leading-relaxed mt-8 mb-8">
              <p>如果你正在构建 AI 产品，</p>
              <p>或者探索技术如何真正触达并帮助人。</p>
              <br/>
              <p>无论是产品、创意，还是关于 AI 的一次交流——</p>
              <p>我都很期待与你对话。</p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="mailto:hello@example.com" 
                className="inline-flex items-center gap-2 px-6 py-3 border border-stone-800 text-[#2C2A29] rounded-full text-sm font-medium transition-all duration-300 hover:bg-black/5 hover:-translate-y-1 hover:shadow-lg no-underline"
              >
                <Mail className="w-4 h-4" />
                <span>hello@example.com</span>
              </a>
              <a 
                href="tel:+8612345678900" 
                className="inline-flex items-center gap-2 px-6 py-3 border border-stone-800 text-[#2C2A29] rounded-full text-sm font-medium transition-all duration-300 hover:bg-black/5 hover:-translate-y-1 hover:shadow-lg no-underline"
              >
                <Phone className="w-4 h-4" />
                <span>+86 123 4567 8900</span>
              </a>
              <div className="relative">
                <button 
                  className="inline-flex items-center gap-2 px-6 py-3 border border-stone-800 text-[#2C2A29] rounded-full text-sm font-medium transition-all duration-300 hover:bg-black/5 hover:-translate-y-1 hover:shadow-lg"
                  onMouseEnter={() => setShowWechat(true)}
                  onMouseLeave={() => setShowWechat(false)}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WeChat</span>
                </button>
                {showWechat && (
                  <div className="absolute top-full left-0 mt-4 p-3 bg-white rounded-2xl shadow-xl shadow-stone-200/50 border border-stone-100 z-50 w-48 animate-in fade-in slide-in-from-top-2">
                    <div className="aspect-square bg-stone-100 rounded-xl overflow-hidden relative">
                      <img 
                        src="/images/wechat.png" 
                        alt="WeChat QR Code" 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                          (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                        }}
                      />
                      <div className="hidden absolute inset-0 flex items-center justify-center text-xs text-stone-400">QR Code</div>
                    </div>
                    <p className="text-center text-xs text-stone-500 mt-2 font-medium">Scan to connect</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
          
          {/* Right Column: Hard Metrics */}
          <div className="flex flex-col gap-6">
            {/* Basic Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="bg-white/40 border border-stone-200 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-200/50"
            >
              <h2 className="text-sm uppercase text-stone-500 mb-4">✦ Basic Info</h2>
              <div className="grid grid-cols-2 gap-y-8 gap-x-4 mt-8">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-stone-400 mb-1.5">Birthday</span>
                  <span className="text-base font-medium text-stone-800">YYYY.MM.DD</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-stone-400 mb-1.5">Location</span>
                  <span className="text-base font-medium text-stone-800">City, Country</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-stone-400 mb-1.5">Status</span>
                  <span className="text-base font-medium text-stone-800">Status</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-stone-400 mb-1.5">MBTI</span>
                  <span className="text-base font-medium font-serif italic text-stone-800">INFJ</span>
                </div>
              </div>
            </motion.div>
            
            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              className="bg-white/40 border border-stone-200 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-200/50"
            >
              <h2 className="text-sm uppercase text-stone-500 mb-4">✦ Education</h2>
              <div className="space-y-4">
                <div>
                  <p className="font-bold text-[#2C2A29]">University Name</p>
                  <p className="text-stone-600">硕士 / 2024.09 - 2027.06</p>
                </div>
                <div>
                  <p className="font-bold text-[#2C2A29]">University Name</p>
                  <p className="text-stone-600">本科 / 2020.09 - 2024.06</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="mt-8 bg-white/40 border border-stone-200 rounded-3xl p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-200/50"
        >
          <h2 className="text-sm uppercase text-stone-500 mb-12">✦ Experience</h2>
          
          <div className="relative flex flex-col lg:flex-row gap-8 lg:gap-6 mt-12">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute top-[7px] left-0 w-full h-[2px] bg-stone-200"></div>
            <div className="lg:hidden absolute top-0 left-[7px] w-[2px] h-full bg-stone-200"></div>
            
            {/* Experience Item 1 */}
            <div className="relative flex-1">
              <div className="absolute lg:top-0 lg:left-0 top-0 left-0 w-4 h-4 rounded-full bg-stone-800 ring-4 ring-[#F9F8F6] z-10"></div>
              <div className="lg:pt-8 lg:pl-0 pl-8 pt-0">
                <h3 className="font-bold text-[#2C2A29] mb-2">Tech Company Name</h3>
              </div>
            </div>
            
            {/* Experience Item 2 */}
            <div className="relative flex-1">
              <div className="absolute lg:top-0 lg:left-0 top-0 left-0 w-4 h-4 rounded-full bg-stone-800 ring-4 ring-[#F9F8F6] z-10"></div>
              <div className="lg:pt-8 lg:pl-0 pl-8 pt-0">
                <h3 className="font-bold text-[#2C2A29] mb-2">Tech Company Name</h3>
              </div>
            </div>
            
            {/* Experience Item 3 */}
            <div className="relative flex-1">
              <div className="absolute lg:top-0 lg:left-0 top-0 left-0 w-4 h-4 rounded-full bg-stone-800 ring-4 ring-[#F9F8F6] z-10"></div>
              <div className="lg:pt-8 lg:pl-0 pl-8 pt-0">
                <h3 className="font-bold text-[#2C2A29] mb-2">Tech Company Name</h3>
              </div>
            </div>
            
            {/* Experience Item 4 */}
            <div className="relative flex-1">
              <div className="absolute lg:top-0 lg:left-0 top-0 left-0 w-4 h-4 rounded-full bg-stone-800 ring-4 ring-[#F9F8F6] z-10"></div>
              <div className="lg:pt-8 lg:pl-0 pl-8 pt-0">
                <h3 className="font-bold text-[#2C2A29] mb-2">Tech Company Name</h3>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}