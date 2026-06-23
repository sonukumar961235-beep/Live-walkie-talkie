'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic, 
  Settings, 
  Users, 
  Radio, 
  Activity, 
  CheckCircle,
  History, 
  VolumeX, 
  Volume2, 
  MapPin, 
  ShieldAlert, 
  Home, 
  MessageSquare,
  LogOut,
  Signal,
  Wifi,
  PhoneCall
} from 'lucide-react';

export default function WalkieTalkieApp() {
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [isReceiving, setIsReceiving] = useState(false);
  const [inChannel, setInChannel] = useState(true);
  const [noiseCancellation, setNoiseCancellation] = useState(true);
  const [locationShared, setLocationShared] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  // Simulated receiving event for demonstration
  useEffect(() => {
    if (!inChannel || isTransmitting) return;
    
    const timer1 = setTimeout(() => {
      setIsReceiving(true);
    }, 8000);
    
    const timer2 = setTimeout(() => {
      setIsReceiving(false);
    }, 11000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [inChannel, isTransmitting]);

  const activeUsers = [
    { id: 1, name: "Alex Chen", avatar: "AC", status: "online", speaking: false },
    { id: 2, name: "Sarah Miller", avatar: "SM", status: "online", speaking: isReceiving },
    { id: 3, name: "David Kim", avatar: "DK", status: "away", speaking: false },
    { id: 4, name: "Emma Watson", avatar: "EW", status: "offline", speaking: false },
  ];

  const messageHistory = [
    { id: 1, user: "Sarah Miller", time: "14:22", duration: "0:04", type: "receive" },
    { id: 2, user: "You", time: "14:20", duration: "0:12", type: "transmit" },
    { id: 3, user: "Alex Chen", time: "14:15", duration: "0:08", type: "receive" },
  ];

  const randomHeights = [15, 25, 12, 35, 20, 30, 18, 28, 14, 22, 16, 26];

  const handlePttDown = (e: React.PointerEvent) => {
    if (!inChannel) return;
    setIsTransmitting(true);
    setIsReceiving(false);
  };

  const handlePttUp = (e: React.PointerEvent) => {
    if (!inChannel) return;
    setIsTransmitting(false);
  };

  return (
    <div className="flex flex-col h-[100dvh] overflow-hidden bg-brand-bg relative text-gray-100 font-sans sm:items-center sm:justify-center">
      {/* Background Ambience */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-brand-primary/[0.08] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-brand-secondary/[0.08] blur-[100px] rounded-full pointer-events-none" />

      {/* Main Mobile Container */}
      <div className="w-full h-full max-w-md mx-auto sm:border sm:border-white/10 sm:rounded-[40px] sm:h-[850px] sm:max-h-[90vh] sm:shadow-2xl sm:overflow-hidden relative flex flex-col bg-brand-bg z-10 isolate">
        
        {/* Header */}
        <header className="flex items-center justify-between px-6 pt-12 pb-4 sm:pt-8 bg-gradient-to-b from-black/80 to-transparent z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-primary to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(0,212,255,0.3)]">
              <Radio className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-lg leading-tight tracking-wide">VoiceLink PTT</h1>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-secondary"></span>
                </span>
                <p className="text-xs text-green-400 font-medium">System Online</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="glass-button p-2.5 rounded-full">
              <Users className="w-5 h-5 text-gray-300" />
            </button>
            <button className="relative w-10 h-10 rounded-full overflow-hidden border border-white/20 flex items-center justify-center bg-gray-800">
              <span className="text-sm font-bold text-gray-300">U1</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content View */}
        <main className="flex-1 overflow-y-auto px-5 pb-24 pt-2 flex flex-col gap-5 relative z-10 custom-scrollbar">
          
          {/* Channel Card */}
          <div className="glass-card p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Signal className="w-24 h-24" />
            </div>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Current Channel</p>
                <h2 className="font-heading font-bold text-2xl">Echo Base Alpha</h2>
                <div className="flex items-center gap-3 mt-2 text-sm text-gray-300">
                  <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-brand-primary" /> 12 Active</span>
                  <span className="flex items-center gap-1.5"><Wifi className="w-4 h-4 text-brand-secondary" /> Strong Signal</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setInChannel(!inChannel)}
              className={`w-full py-3 rounded-xl font-medium tracking-wide transition-all ${inChannel ? 'glass-button text-red-400 border-red-500/30 hover:bg-red-500/10' : 'bg-brand-primary text-black hover:bg-brand-primary/90'}`}
            >
              <div className="flex items-center justify-center gap-2">
                {inChannel ? <LogOut className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                {inChannel ? 'Leave Channel' : 'Join Channel Phase'}
              </div>
            </button>
          </div>

          {/* Quick Controls */}
          <div className="grid grid-cols-3 gap-3">
            <button 
              onClick={() => setNoiseCancellation(!noiseCancellation)}
              className={`glass-card p-3 flex flex-col items-center justify-center gap-2 transition-colors ${noiseCancellation ? 'border-brand-primary/50 text-brand-primary' : 'text-gray-400'}`}
            >
              {noiseCancellation ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              <span className="text-[10px] uppercase tracking-wider font-semibold">Clear Voice</span>
            </button>
            <button 
              onClick={() => setLocationShared(!locationShared)}
              className={`glass-card p-3 flex flex-col items-center justify-center gap-2 transition-colors ${locationShared ? 'border-brand-secondary/50 text-brand-secondary' : 'text-gray-400'}`}
            >
              <MapPin className="w-5 h-5" />
              <span className="text-[10px] uppercase tracking-wider font-semibold">Location</span>
            </button>
            <button className="glass-card p-3 flex flex-col items-center justify-center gap-2 text-red-400 hover:bg-red-500/10 border-red-500/20 transition-colors">
              <ShieldAlert className="w-5 h-5" />
              <span className="text-[10px] uppercase tracking-wider font-semibold">SOS Alert</span>
            </button>
          </div>

          {/* Main PTT Button Area */}
          <div className="flex flex-col items-center justify-center py-6">
            <div className="relative w-48 h-48 flex items-center justify-center">
              
              {/* Ripple Animations */}
              <AnimatePresence>
                {isTransmitting && (
                  <motion.div
                    key="transmitting-pulse-1"
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full bg-red-500/50"
                  />
                )}
                {isTransmitting && (
                  <motion.div
                    key="transmitting-pulse-2"
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    animate={{ scale: 2, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                    className="absolute inset-0 rounded-full bg-red-500/30"
                  />
                )}
                {isReceiving && (
                  <motion.div
                    key="receiving-pulse-1"
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full bg-brand-secondary/50"
                  />
                )}
              </AnimatePresence>

              <motion.button
                onPointerDown={handlePttDown}
                onPointerUp={handlePttUp}
                onPointerLeave={handlePttUp}
                whileTap={{ scale: 0.95 }}
                className={`relative z-10 w-40 h-40 rounded-full flex flex-col items-center justify-center gap-2 shadow-2xl transition-all duration-300 select-none touch-none
                  ${!inChannel ? 'bg-gray-800 text-gray-500 cursor-not-allowed opacity-50' : 
                    isTransmitting ? 'bg-red-500 text-white shadow-[0_0_40px_rgba(239,68,68,0.6)]' : 
                    isReceiving ? 'bg-brand-secondary text-black shadow-[0_0_40px_rgba(0,255,136,0.5)]' : 
                    'bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] border-4 border-white/10 text-white hover:border-brand-primary/50'
                  }`}
              >
                <Mic className={`w-12 h-12 ${isTransmitting || isReceiving ? 'animate-pulse' : ''}`} />
                <span className="font-heading font-bold text-sm tracking-widest uppercase">
                  {!inChannel ? 'Offline' : isTransmitting ? 'Transmitting' : isReceiving ? 'Receiving' : 'Push to Talk'}
                </span>
              </motion.button>
            </div>
            
            {/* Audio Wave Visualizer (Mock) */}
            <div className="h-10 mt-6 flex items-center justify-center gap-1">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: (isTransmitting || isReceiving) ? [10, randomHeights[i], 10] : 10,
                    opacity: (isTransmitting || isReceiving) ? 1 : 0.3
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                    delay: i * 0.05
                  }}
                  className={`w-1.5 rounded-full ${isTransmitting ? 'bg-red-400' : isReceiving ? 'bg-brand-secondary' : 'bg-gray-600'}`}
                />
              ))}
            </div>
          </div>

          {/* Active Users List */}
          <div className="glass-card flex flex-col">
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-heading font-semibold flex items-center gap-2">
                <Users className="w-4 h-4 text-brand-primary" /> Squad Members
              </h3>
              <span className="text-xs bg-white/10 px-2 py-1 rounded-md text-gray-300">4 Online</span>
            </div>
            <div className="p-2">
              {activeUsers.map(user => (
                <div key={user.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center font-bold text-sm border-2 border-transparent group-hover:border-white/20 transition-all">
                        {user.avatar}
                      </div>
                      <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#0A0A0A] ${user.status === 'online' ? 'bg-brand-secondary' : user.status === 'away' ? 'bg-amber-400' : 'bg-gray-500'}`} />
                    </div>
                    <div>
                      <p className={`font-medium ${user.speaking ? 'text-brand-secondary' : 'text-gray-200'}`}>{user.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{user.status}</p>
                    </div>
                  </div>
                  {user.speaking && (
                    <div className="flex items-center gap-1">
                       <motion.div animate={{ height: [4, 12, 4] }} transition={{ duration: 0.5, repeat: Infinity }} className="w-1 bg-brand-secondary rounded-full" />
                       <motion.div animate={{ height: [4, 16, 4] }} transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }} className="w-1 bg-brand-secondary rounded-full" />
                       <motion.div animate={{ height: [4, 8, 4] }} transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }} className="w-1 bg-brand-secondary rounded-full" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Message History Minimal */}
          <div className="glass-card flex flex-col mb-4">
             <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-heading font-semibold flex items-center gap-2">
                <History className="w-4 h-4 text-brand-primary" /> Recent Logs
              </h3>
            </div>
            <div className="p-2 flex flex-col gap-1">
              {messageHistory.map(msg => (
                <div key={msg.id} className="flex items-center justify-between p-3 rounded-lg text-sm hover:bg-white/5">
                  <div className="flex items-center gap-3">
                    {msg.type === 'transmit' ? <Mic className="w-4 h-4 text-gray-500" /> : <Volume2 className="w-4 h-4 text-gray-500" />}
                    <span className="font-medium text-gray-300">{msg.user}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>{msg.duration}s</span>
                    <span>{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </main>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 w-full glass-card rounded-none rounded-t-[30px] border-b-0 border-r-0 border-l-0 px-6 py-4 flex justify-between items-center z-20 pb-8 sm:pb-4 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
          <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-brand-primary' : 'text-gray-500 hover:text-gray-300'}`}>
            <Home className="w-6 h-6" />
            <span className="text-[10px] font-medium">Home</span>
          </button>
          <button onClick={() => setActiveTab('channels')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'channels' ? 'text-brand-primary' : 'text-gray-500 hover:text-gray-300'}`}>
            <Radio className="w-6 h-6" />
            <span className="text-[10px] font-medium">Channels</span>
          </button>
          <div className="relative -top-6">
            <button className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand-primary to-blue-600 flex items-center justify-center shadow-lg shadow-brand-primary/30 border-4 border-[#0A0A0A] text-white hover:scale-105 transition-transform">
              <PhoneCall className="w-6 h-6" />
            </button>
          </div>
          <button onClick={() => setActiveTab('messages')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'messages' ? 'text-brand-primary' : 'text-gray-500 hover:text-gray-300'}`}>
            <MessageSquare className="w-6 h-6" />
            <span className="text-[10px] font-medium">Chat</span>
          </button>
          <button onClick={() => setActiveTab('settings')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'settings' ? 'text-brand-primary' : 'text-gray-500 hover:text-gray-300'}`}>
            <Settings className="w-6 h-6" />
            <span className="text-[10px] font-medium">Settings</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
