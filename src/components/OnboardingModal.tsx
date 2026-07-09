import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Briefcase, Mail, Phone, Globe, MapPin, 
  Linkedin, Github, Twitter, Sparkles, ArrowRight, ArrowLeft, Check 
} from 'lucide-react';
import { BusinessCardData, SocialLink } from '../types';
import { INITIAL_CARD_DATA, AVATAR_PRESETS } from '../constants';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: (data: BusinessCardData) => void;
  onClose: () => void;
}

export default function OnboardingModal({ isOpen, onComplete, onClose }: OnboardingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<BusinessCardData>>({
    name: '',
    pronouns: '',
    title: '',
    company: '',
    bio: '',
    avatarUrl: AVATAR_PRESETS[0],
    email: '',
    phone: '',
    website: '',
    location: '',
    socialLinks: [
      { id: '1', platform: 'linkedin', label: 'LinkedIn', url: '', iconName: 'Linkedin' },
      { id: '2', platform: 'github', label: 'GitHub', url: '', iconName: 'Github' },
      { id: '3', platform: 'twitter', label: 'Twitter', url: '', iconName: 'Twitter' },
    ],
    portfolioItems: [
      { id: 'p1', title: 'Example Project', description: 'Brief description of an impressive thing you did!' }
    ],
    themeSettings: { ...INITIAL_CARD_DATA.themeSettings }
  });

  const updateField = (field: keyof BusinessCardData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateSocial = (platform: string, value: string) => {
    setFormData(prev => {
      const updatedLinks = (prev.socialLinks || []).map(link => {
        if (link.platform === platform) {
          return { ...link, url: value };
        }
        return link;
      });
      return { ...prev, socialLinks: updatedLinks };
    });
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Validate name
      const finalData: BusinessCardData = {
        name: formData.name || 'Anonymous User',
        pronouns: formData.pronouns || '',
        title: formData.title || 'Creative Professional',
        company: formData.company || 'Independent',
        bio: formData.bio || 'Passionate builder, creator, and enthusiast.',
        avatarUrl: formData.avatarUrl || AVATAR_PRESETS[0],
        email: formData.email || 'hello@yourdomain.com',
        phone: formData.phone || '+1 (555) 012-3456',
        website: formData.website || 'https://yourdomain.com',
        location: formData.location || 'Remote',
        socialLinks: (formData.socialLinks || []).filter(link => link.url !== ''),
        portfolioItems: formData.portfolioItems || [],
        themeSettings: formData.themeSettings || { ...INITIAL_CARD_DATA.themeSettings }
      };
      onComplete(finalData);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleUseDemo = () => {
    onComplete(INITIAL_CARD_DATA);
  };

  const handlePrefillDemo = () => {
    setFormData({
      name: 'Alex Rivera',
      pronouns: 'they/them',
      title: 'Lead Software Architect',
      company: 'Quantum Systems Inc.',
      bio: 'Building developer ecosystems & visual frameworks. Passionate about performant user interfaces, distributed architecture, and open source development.',
      avatarUrl: AVATAR_PRESETS[0],
      email: 'alex.rivera@quantumsystems.io',
      phone: '+1 (555) 019-2834',
      website: 'https://quantumsystems.io',
      location: 'San Francisco, CA',
      socialLinks: [
        { id: '1', platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/alex-rivera', iconName: 'Linkedin' },
        { id: '2', platform: 'github', label: 'GitHub', url: 'https://github.com/alex-rivera', iconName: 'Github' },
        { id: '3', platform: 'twitter', label: 'Twitter', url: 'https://twitter.com/alex_rivera', iconName: 'Twitter' },
      ],
      portfolioItems: [
        { id: 'p1', title: 'VisiGrid Framework', description: 'A lightweight canvas rendering engine built with React and WebGL, yielding 60fps data visualizations.' },
        { id: 'p2', title: 'Distributed Web Server', description: 'Highly concurrent Rust HTTP server with load balancing and auto-scaling telemetry.' }
      ],
      themeSettings: {
        templateId: 'minimalist',
        primaryColor: '#3b82f6',
        secondaryColor: '#1e3a8a',
        textColor: '#0f172a',
        backgroundColor: '#ffffff',
        fontStyle: 'sans',
        borderRadius: 'xl',
        showQrCode: true,
        texturePattern: 'grid',
      }
    });
  };

  if (!isOpen) return null;

  const totalSteps = 4;
  const progressPercent = (step / totalSteps) * 100;

  return (
    <div id="onboarding-overlay" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <motion.div 
        id="onboarding-container"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
        className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 w-full max-w-2xl overflow-hidden flex flex-col my-8"
      >
        {/* Banner */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-6 md:p-8 text-white relative">
          <div className="absolute right-4 top-4">
            <button 
              id="btn-use-demo"
              onClick={handleUseDemo}
              className="text-xs bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-medium px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 border border-white/10"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Skip / Use Demo Card
            </button>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-sans tracking-tight">Create Your Digital Card</h2>
          <p className="text-blue-100 text-sm mt-1">Generate a contactless smart card in seconds</p>

          {/* Progress bar */}
          <div className="mt-6 bg-white/20 h-1.5 rounded-full overflow-hidden">
            <motion.div 
              id="onboarding-progress-bar"
              className="bg-white h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="flex justify-between items-center mt-2 text-xs text-blue-200">
            <span>Step {step} of {totalSteps}</span>
            <span className="font-semibold">
              {step === 1 && 'Personal Profile'}
              {step === 2 && 'Contact & Coordinates'}
              {step === 3 && 'Social Networks'}
              {step === 4 && 'Aesthetic Theme'}
            </span>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 md:p-8 flex-1 overflow-y-auto max-h-[55vh]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                id="onboarding-step-1"
                key="step1"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-600" />
                    Who is this business card for?
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Let's set up the core identity that appears on your smart card.</p>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 p-4 rounded-2xl gap-3">
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Want to test with full links quickly?</p>
                      <p className="text-[10px] text-slate-600 dark:text-slate-400">Autofill all steps with premium realistic dummy credentials with one click.</p>
                    </div>
                  </div>
                  <button
                    id="btn-onboarding-prefill"
                    type="button"
                    onClick={handlePrefillDemo}
                    className="w-full sm:w-auto text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-xl transition-all shadow-sm shrink-0 active:scale-95"
                  >
                    Prefill Demo Info
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Full Name *</label>
                    <input 
                      id="input-onboarding-name"
                      type="text" 
                      placeholder="e.g. Alex Rivera"
                      value={formData.name || ''} 
                      onChange={e => updateField('name', e.target.value)}
                      className="w-full text-sm p-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Pronouns (Optional)</label>
                    <input 
                      id="input-onboarding-pronouns"
                      type="text" 
                      placeholder="e.g. they/them, she/her"
                      value={formData.pronouns || ''} 
                      onChange={e => updateField('pronouns', e.target.value)}
                      className="w-full text-sm p-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Job Title</label>
                    <input 
                      id="input-onboarding-title"
                      type="text" 
                      placeholder="e.g. Lead Software Architect"
                      value={formData.title || ''} 
                      onChange={e => updateField('title', e.target.value)}
                      className="w-full text-sm p-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Company / Organization</label>
                    <input 
                      id="input-onboarding-company"
                      type="text" 
                      placeholder="e.g. Quantum Systems Inc."
                      value={formData.company || ''} 
                      onChange={e => updateField('company', e.target.value)}
                      className="w-full text-sm p-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Professional Bio / Elevator Pitch</label>
                  <textarea 
                    id="input-onboarding-bio"
                    placeholder="Briefly state what you excel at or what problems you solve..."
                    value={formData.bio || ''} 
                    onChange={e => updateField('bio', e.target.value)}
                    rows={3}
                    className="w-full text-sm p-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Select Profile Image Preset</label>
                  <div className="flex gap-3 overflow-x-auto pb-1">
                    {AVATAR_PRESETS.map((url, idx) => (
                      <button
                        id={`btn-avatar-preset-${idx}`}
                        key={idx}
                        type="button"
                        onClick={() => updateField('avatarUrl', url)}
                        className={`relative w-12 h-12 rounded-full overflow-hidden border-2 flex-shrink-0 transition-all ${
                          formData.avatarUrl === url ? 'border-blue-600 scale-110 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={url} alt={`Preset ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        {formData.avatarUrl === url && (
                          <div className="absolute inset-0 bg-blue-600/30 flex items-center justify-center">
                            <Check className="w-4 h-4 text-white font-bold" />
                          </div>
                        )}
                      </button>
                    ))}
                    <div className="flex items-center text-xs text-slate-400 pl-2">
                      or customize later!
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                id="onboarding-step-2"
                key="step2"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                    How should people contact you?
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">This info populates the interactive click-to-action buttons on your card.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-slate-400" /> Email Address
                    </label>
                    <input 
                      id="input-onboarding-email"
                      type="email" 
                      placeholder="e.g. alex.rivera@company.com"
                      value={formData.email || ''} 
                      onChange={e => updateField('email', e.target.value)}
                      className="w-full text-sm p-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-400" /> Phone Number
                    </label>
                    <input 
                      id="input-onboarding-phone"
                      type="tel" 
                      placeholder="e.g. +1 (555) 019-2834"
                      value={formData.phone || ''} 
                      onChange={e => updateField('phone', e.target.value)}
                      className="w-full text-sm p-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-slate-400" /> Website URL
                    </label>
                    <input 
                      id="input-onboarding-website"
                      type="url" 
                      placeholder="e.g. https://quantumsystems.io"
                      value={formData.website || ''} 
                      onChange={e => updateField('website', e.target.value)}
                      className="w-full text-sm p-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> Work Location
                    </label>
                    <input 
                      id="input-onboarding-location"
                      type="text" 
                      placeholder="e.g. San Francisco, CA (or Remote)"
                      value={formData.location || ''} 
                      onChange={e => updateField('location', e.target.value)}
                      className="w-full text-sm p-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                id="onboarding-step-3"
                key="step3"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <Linkedin className="w-5 h-5 text-blue-600" />
                    Social Network Connections
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Provide social links. These render as elegant interactive badges on your card back.</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 flex-shrink-0">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div className="flex-1 space-y-0.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">LinkedIn Profile URL</label>
                      <input 
                        id="input-onboarding-linkedin"
                        type="url" 
                        placeholder="https://linkedin.com/in/username"
                        value={formData.socialLinks?.find(l => l.platform === 'linkedin')?.url || ''} 
                        onChange={e => updateSocial('linkedin', e.target.value)}
                        className="w-full text-sm p-2.5 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-800 dark:text-slate-200 flex-shrink-0">
                      <Github className="w-5 h-5" />
                    </div>
                    <div className="flex-1 space-y-0.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">GitHub Profile URL</label>
                      <input 
                        id="input-onboarding-github"
                        type="url" 
                        placeholder="https://github.com/username"
                        value={formData.socialLinks?.find(l => l.platform === 'github')?.url || ''} 
                        onChange={e => updateSocial('github', e.target.value)}
                        className="w-full text-sm p-2.5 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/40 flex items-center justify-center text-sky-500 flex-shrink-0">
                      <Twitter className="w-5 h-5" />
                    </div>
                    <div className="flex-1 space-y-0.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Twitter / X URL</label>
                      <input 
                        id="input-onboarding-twitter"
                        type="url" 
                        placeholder="https://twitter.com/username"
                        value={formData.socialLinks?.find(l => l.platform === 'twitter')?.url || ''} 
                        onChange={e => updateSocial('twitter', e.target.value)}
                        className="w-full text-sm p-2.5 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                id="onboarding-step-4"
                key="step4"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                    Choose Starter Aesthetic Template
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Select a starting theme. You can deeply customize layouts, textures, fonts, and colors in the dashboard.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    id="btn-starter-minimalist"
                    type="button"
                    onClick={() => setFormData(prev => ({
                      ...prev,
                      themeSettings: {
                        ...(prev.themeSettings || INITIAL_CARD_DATA.themeSettings),
                        templateId: 'minimalist',
                        primaryColor: '#3b82f6',
                        backgroundColor: '#ffffff',
                        textColor: '#0f172a',
                        fontStyle: 'sans',
                        borderRadius: 'xl',
                        texturePattern: 'grid'
                      }
                    }))}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      formData.themeSettings?.templateId === 'minimalist'
                        ? 'border-blue-600 bg-blue-50/40 dark:bg-blue-950/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">Modern Minimalist</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Clean negative spaces, crisp dividers, high-contrast text. Designer-first vibe.</p>
                  </button>

                  <button
                    id="btn-starter-tech"
                    type="button"
                    onClick={() => setFormData(prev => ({
                      ...prev,
                      themeSettings: {
                        ...(prev.themeSettings || INITIAL_CARD_DATA.themeSettings),
                        templateId: 'tech-dark',
                        primaryColor: '#10b981',
                        backgroundColor: '#0b0f19',
                        textColor: '#f3f4f6',
                        fontStyle: 'mono',
                        borderRadius: 'md',
                        texturePattern: 'grid'
                      }
                    }))}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      formData.themeSettings?.templateId === 'tech-dark'
                        ? 'border-blue-600 bg-blue-50/40 dark:bg-blue-950/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">Tech Dark</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Midnight dark carbon matrix, sharp corners, radiant terminal green accents.</p>
                  </button>

                  <button
                    id="btn-starter-corporate"
                    type="button"
                    onClick={() => setFormData(prev => ({
                      ...prev,
                      themeSettings: {
                        ...(prev.themeSettings || INITIAL_CARD_DATA.themeSettings),
                        templateId: 'corporate-elite',
                        primaryColor: '#d4af37',
                        backgroundColor: '#111111',
                        textColor: '#fafafa',
                        fontStyle: 'serif',
                        borderRadius: 'none',
                        texturePattern: 'none'
                      }
                    }))}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      formData.themeSettings?.templateId === 'corporate-elite'
                        ? 'border-blue-600 bg-blue-50/40 dark:bg-blue-950/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">Corporate Elite</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Symmetrical luxury, royal serif typography, elegant gold line embellishments.</p>
                  </button>

                  <button
                    id="btn-starter-creative"
                    type="button"
                    onClick={() => setFormData(prev => ({
                      ...prev,
                      themeSettings: {
                        ...(prev.themeSettings || INITIAL_CARD_DATA.themeSettings),
                        templateId: 'creative-aura',
                        primaryColor: '#ec4899',
                        backgroundColor: '#f5f3ff',
                        textColor: '#1e1b4b',
                        fontStyle: 'display',
                        borderRadius: 'full',
                        texturePattern: 'gradient'
                      }
                    }))}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      formData.themeSettings?.templateId === 'creative-aura'
                        ? 'border-blue-600 bg-blue-50/40 dark:bg-blue-950/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">Creative Aura</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Vibrant dreamy pastel blur, organic shapes, and circular portrait layout.</p>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Footer */}
        <div className="bg-slate-50 dark:bg-slate-900/60 p-5 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <button
            id="btn-onboarding-back"
            type="button"
            onClick={handleBack}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-all ${
              step === 1 
                ? 'opacity-0 pointer-events-none' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <button
            id="btn-onboarding-next"
            type="button"
            onClick={handleNext}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-md shadow-blue-500/10 hover:shadow-lg transition-all"
          >
            {step === totalSteps ? 'Generate Card' : 'Continue'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
