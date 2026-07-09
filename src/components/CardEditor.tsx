import React, { useState, useRef } from 'react';
import { 
  User, Palette, Link2, Plus, Trash2, Briefcase, 
  Smile, Upload, LayoutGrid, Type, QrCode, Grid, Check, HelpCircle 
} from 'lucide-react';
import { BusinessCardData, SocialLink, PortfolioItem, TemplateId, FontStyle } from '../types';
import { COLOR_PALETTES, FONTS, AVATAR_PRESETS } from '../constants';

interface CardEditorProps {
  cardData: BusinessCardData;
  onUpdate: (data: BusinessCardData) => void;
}

type ActiveTab = 'profile' | 'style' | 'socials' | 'portfolio';

export default function CardEditor({ cardData, onUpdate }: CardEditorProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('profile');
  const [newPlatform, setNewPlatform] = useState<SocialLink['platform']>('linkedin');
  const [newUrl, setNewUrl] = useState('');
  
  const [portfolioTitle, setPortfolioTitle] = useState('');
  const [portfolioDesc, setPortfolioDesc] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Helper to trigger profile data updates
  const updateProfileField = (field: keyof BusinessCardData, value: any) => {
    onUpdate({
      ...cardData,
      [field]: value
    });
  };

  // Helper to update theme setting
  const updateThemeField = (field: keyof BusinessCardData['themeSettings'], value: any) => {
    onUpdate({
      ...cardData,
      themeSettings: {
        ...cardData.themeSettings,
        [field]: value
      }
    });
  };

  // Preset palette applicator
  const applyPalette = (palette: typeof COLOR_PALETTES[0]) => {
    onUpdate({
      ...cardData,
      themeSettings: {
        ...cardData.themeSettings,
        primaryColor: palette.primary,
        secondaryColor: palette.secondary,
        backgroundColor: palette.bg,
        textColor: palette.text
      }
    });
  };

  // Handle local image file upload and convert to base64 for persistent storage
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size too large. Please select an image under 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          updateProfileField('avatarUrl', reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Add social link
  const handleAddSocial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl) return;

    let cleanUrl = newUrl.trim();
    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
      cleanUrl = 'https://' + cleanUrl;
    }

    const platformLabel = newPlatform.charAt(0).toUpperCase() + newPlatform.slice(1);
    
    const newLink: SocialLink = {
      id: Date.now().toString(),
      platform: newPlatform,
      label: platformLabel,
      url: cleanUrl,
      iconName: newPlatform.charAt(0).toUpperCase() + newPlatform.slice(1)
    };

    const updatedLinks = [...cardData.socialLinks, newLink];
    updateProfileField('socialLinks', updatedLinks);
    setNewUrl('');
  };

  // Remove social link
  const handleRemoveSocial = (id: string) => {
    const updatedLinks = cardData.socialLinks.filter(l => l.id !== id);
    updateProfileField('socialLinks', updatedLinks);
  };

  // Add portfolio item
  const handleAddPortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!portfolioTitle || !portfolioDesc) return;

    const newItem: PortfolioItem = {
      id: Date.now().toString(),
      title: portfolioTitle.trim(),
      description: portfolioDesc.trim()
    };

    const updatedPortfolio = [...cardData.portfolioItems, newItem];
    updateProfileField('portfolioItems', updatedPortfolio);
    setPortfolioTitle('');
    setPortfolioDesc('');
  };

  // Remove portfolio item
  const handleRemovePortfolio = (id: string) => {
    const updatedPortfolio = cardData.portfolioItems.filter(item => item.id !== id);
    updateProfileField('portfolioItems', updatedPortfolio);
  };

  // Preset templates with nice defaults
  const handleTemplateChange = (templateId: TemplateId) => {
    let settings = { ...cardData.themeSettings, templateId };
    
    // Apply template-specific aesthetics
    if (templateId === 'minimalist') {
      settings.backgroundColor = '#ffffff';
      settings.textColor = '#0f172a';
      settings.primaryColor = '#3b82f6';
      settings.fontStyle = 'sans';
      settings.borderRadius = 'xl';
      settings.texturePattern = 'grid';
    } else if (templateId === 'tech-dark') {
      settings.backgroundColor = '#0b0f19';
      settings.textColor = '#f3f4f6';
      settings.primaryColor = '#10b981';
      settings.fontStyle = 'mono';
      settings.borderRadius = 'md';
      settings.texturePattern = 'grid';
    } else if (templateId === 'corporate-elite') {
      settings.backgroundColor = '#111111';
      settings.textColor = '#fafafa';
      settings.primaryColor = '#d4af37';
      settings.fontStyle = 'serif';
      settings.borderRadius = 'none';
      settings.texturePattern = 'none';
    } else if (templateId === 'creative-aura') {
      settings.backgroundColor = '#f5f3ff';
      settings.textColor = '#1e1b4b';
      settings.primaryColor = '#ec4899';
      settings.fontStyle = 'display';
      settings.borderRadius = 'full';
      settings.texturePattern = 'gradient';
    } else if (templateId === 'bold-brutalist') {
      settings.backgroundColor = '#fef08a';
      settings.textColor = '#000000';
      settings.primaryColor = '#000000';
      settings.fontStyle = 'display';
      settings.borderRadius = 'none';
      settings.texturePattern = 'dots';
    }

    onUpdate({
      ...cardData,
      themeSettings: settings
    });
  };

  return (
    <div id="card-editor-root" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-md h-full flex flex-col">
      {/* Tab Selectors */}
      <div className="flex gap-1.5 p-1 bg-slate-50 dark:bg-slate-800/50 rounded-2xl mb-6">
        <button
          id="editor-tab-profile"
          type="button"
          onClick={() => setActiveTab('profile')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'profile' 
              ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <User className="w-4 h-4" />
          <span className="hidden sm:inline">Profile</span>
        </button>
        <button
          id="editor-tab-style"
          type="button"
          onClick={() => setActiveTab('style')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'style' 
              ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span className="hidden sm:inline">Design</span>
        </button>
        <button
          id="editor-tab-socials"
          type="button"
          onClick={() => setActiveTab('socials')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'socials' 
              ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Link2 className="w-4 h-4" />
          <span className="hidden sm:inline">Socials</span>
        </button>
        <button
          id="editor-tab-portfolio"
          type="button"
          onClick={() => setActiveTab('portfolio')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'portfolio' 
              ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span className="hidden sm:inline">Portfolio</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="flex-1 overflow-y-auto pr-1">
        
        {/* ================= PROFILE PANEL ================= */}
        {activeTab === 'profile' && (
          <div id="editor-panel-profile" className="space-y-5 animate-fadeIn">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">Contact Profile Details</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Display Name</label>
                <input 
                  id="input-editor-name"
                  type="text" 
                  value={cardData.name} 
                  onChange={e => updateProfileField('name', e.target.value)}
                  className="w-full text-sm p-3 border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Pronouns</label>
                <input 
                  id="input-editor-pronouns"
                  type="text" 
                  value={cardData.pronouns || ''} 
                  placeholder="e.g. they/them"
                  onChange={e => updateProfileField('pronouns', e.target.value)}
                  className="w-full text-sm p-3 border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Job Title</label>
                <input 
                  id="input-editor-title"
                  type="text" 
                  value={cardData.title} 
                  onChange={e => updateProfileField('title', e.target.value)}
                  className="w-full text-sm p-3 border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Company Name</label>
                <input 
                  id="input-editor-company"
                  type="text" 
                  value={cardData.company} 
                  onChange={e => updateProfileField('company', e.target.value)}
                  className="w-full text-sm p-3 border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Short Bio</label>
              <textarea 
                id="input-editor-bio"
                value={cardData.bio} 
                onChange={e => updateProfileField('bio', e.target.value)}
                rows={2}
                className="w-full text-sm p-3 border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white resize-none"
              />
            </div>

            {/* Profile image picker */}
            <div className="space-y-2 p-4 border border-slate-100 dark:border-slate-800 rounded-2xl">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                <Smile className="w-4 h-4 text-blue-500" />
                Profile Avatar / Headshot
              </label>
              
              <div className="flex gap-3 overflow-x-auto py-1">
                {AVATAR_PRESETS.map((url, idx) => (
                  <button
                    id={`btn-editor-avatar-${idx}`}
                    key={idx}
                    type="button"
                    onClick={() => updateProfileField('avatarUrl', url)}
                    className={`w-10 h-10 rounded-full overflow-hidden border-2 flex-shrink-0 transition-all ${
                      cardData.avatarUrl === url ? 'border-blue-600 scale-110 shadow' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={url} alt={`Preset ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input 
                  id="file-editor-avatar"
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
                <button
                  id="btn-upload-avatar"
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload Custom Photo
                </button>
              </div>
            </div>

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider pt-3">Coordinates & Address</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Email</label>
                <input 
                  id="input-editor-email"
                  type="email" 
                  value={cardData.email} 
                  onChange={e => updateProfileField('email', e.target.value)}
                  className="w-full text-sm p-3 border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Phone</label>
                <input 
                  id="input-editor-phone"
                  type="text" 
                  value={cardData.phone} 
                  onChange={e => updateProfileField('phone', e.target.value)}
                  className="w-full text-sm p-3 border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Website</label>
                <input 
                  id="input-editor-website"
                  type="url" 
                  value={cardData.website} 
                  onChange={e => updateProfileField('website', e.target.value)}
                  className="w-full text-sm p-3 border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Location</label>
                <input 
                  id="input-editor-location"
                  type="text" 
                  value={cardData.location} 
                  onChange={e => updateProfileField('location', e.target.value)}
                  className="w-full text-sm p-3 border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* ================= STYLE PANEL ================= */}
        {activeTab === 'style' && (
          <div id="editor-panel-style" className="space-y-6 animate-fadeIn">
            {/* Templates Selector */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1">
                <LayoutGrid className="w-4 h-4 text-blue-500" />
                Select Template Blueprint
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'minimalist', name: 'Minimalist' },
                  { id: 'tech-dark', name: 'Tech Dark' },
                  { id: 'corporate-elite', name: 'Corporate Elite' },
                  { id: 'creative-aura', name: 'Creative Aura' },
                  { id: 'bold-brutalist', name: 'Brutalist Yellow' },
                ].map(t => (
                  <button
                    id={`btn-editor-template-${t.id}`}
                    key={t.id}
                    type="button"
                    onClick={() => handleTemplateChange(t.id as TemplateId)}
                    className={`p-3 text-xs font-bold rounded-xl border text-left transition-all ${
                      cardData.themeSettings.templateId === t.id
                        ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400'
                        : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Palette options */}
            <div className="space-y-2 pt-2">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1">
                <Palette className="w-4 h-4 text-blue-500" />
                Theme & Palette Presets
              </h3>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {COLOR_PALETTES.map(p => {
                  const isSelected = 
                    cardData.themeSettings.primaryColor.toLowerCase() === p.primary.toLowerCase() &&
                    cardData.themeSettings.backgroundColor.toLowerCase() === p.bg.toLowerCase();
                  
                  return (
                    <button
                      id={`btn-editor-palette-${p.id}`}
                      key={p.id}
                      type="button"
                      onClick={() => applyPalette(p)}
                      title={p.name}
                      className={`h-10 rounded-xl relative flex flex-col items-center justify-center border transition-all ${
                        isSelected ? 'border-slate-800 dark:border-white scale-110 shadow-md' : 'border-slate-100 dark:border-slate-800'
                      }`}
                      style={{ backgroundColor: p.bg }}
                    >
                      <div className="w-5 h-5 rounded-full flex-shrink-0" style={{ backgroundColor: p.primary }} />
                      {isSelected && (
                        <div className="absolute inset-0 bg-slate-900/10 dark:bg-white/10 flex items-center justify-center rounded-xl">
                          <Check className="w-4 h-4 text-slate-800 dark:text-white" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Typography Selector */}
            <div className="space-y-2 pt-2">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1">
                <Type className="w-4 h-4 text-blue-500" />
                Typography Pairings
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {FONTS.map(f => (
                  <button
                    id={`btn-editor-font-${f.id}`}
                    key={f.id}
                    type="button"
                    onClick={() => updateThemeField('fontStyle', f.id as FontStyle)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      cardData.themeSettings.fontStyle === f.id
                        ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 font-bold'
                        : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <span className={`text-xs ${f.class}`}>{f.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Textures and Backdrops */}
            <div className="space-y-2 pt-2">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1">
                <Grid className="w-4 h-4 text-blue-500" />
                Card Textures
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'none', label: 'Solid Solid' },
                  { id: 'grid', label: 'Tech Grid' },
                  { id: 'dots', label: 'Potted Dots' },
                  { id: 'glassmorphism', label: 'Glossy Glass' },
                  { id: 'gradient', label: 'Warm Gradient' },
                ].map(textu => (
                  <button
                    id={`btn-editor-texture-${textu.id}`}
                    key={textu.id}
                    type="button"
                    onClick={() => updateThemeField('texturePattern', textu.id)}
                    className={`p-2 rounded-xl border text-center text-[11px] font-semibold transition-all ${
                      cardData.themeSettings.texturePattern === textu.id
                        ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400'
                        : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {textu.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Roundness Selection */}
            <div className="space-y-2 pt-2">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
                Border Radius
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'none', label: 'Stark' },
                  { id: 'md', label: 'Compact' },
                  { id: 'xl', label: 'Rounded' },
                  { id: 'full', label: 'Capsule' },
                ].map(rad => (
                  <button
                    id={`btn-editor-radius-${rad.id}`}
                    key={rad.id}
                    type="button"
                    onClick={() => updateThemeField('borderRadius', rad.id)}
                    className={`p-2 rounded-xl border text-center text-xs font-semibold transition-all ${
                      cardData.themeSettings.borderRadius === rad.id
                        ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400'
                        : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {rad.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Back Elements: QR Code Toggle */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <QrCode className="w-4 h-4 text-slate-500" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">Display Contact QR Code</h4>
                  <p className="text-[10px] text-slate-400">Renders high-contrast QR on back of card</p>
                </div>
              </div>
              <button
                id="btn-toggle-qr"
                type="button"
                onClick={() => updateThemeField('showQrCode', !cardData.themeSettings.showQrCode)}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 focus:outline-none ${
                  cardData.themeSettings.showQrCode ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-800'
                }`}
              >
                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                  cardData.themeSettings.showQrCode ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>
        )}

        {/* ================= SOCIALS PANEL ================= */}
        {activeTab === 'socials' && (
          <div id="editor-panel-socials" className="space-y-5 animate-fadeIn">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
              <Link2 className="w-4 h-4 text-blue-500" />
              Manage Social Channels
            </h3>
            
            {/* Quick add social link form */}
            <form onSubmit={handleAddSocial} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Connect New Handle</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Platform</label>
                  <select
                    id="select-editor-platform"
                    value={newPlatform}
                    onChange={e => setNewPlatform(e.target.value as SocialLink['platform'])}
                    className="w-full text-xs p-2.5 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white font-medium"
                  >
                    <option value="linkedin">LinkedIn</option>
                    <option value="github">GitHub</option>
                    <option value="twitter">Twitter / X</option>
                    <option value="instagram">Instagram</option>
                    <option value="youtube">YouTube</option>
                    <option value="website">Custom Website</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">URL / Handle</label>
                  <input
                    id="input-editor-social-url"
                    type="text"
                    placeholder="e.g. linkedin.com/in/alex"
                    value={newUrl}
                    onChange={e => setNewUrl(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                  />
                </div>
              </div>

              <button
                id="btn-add-social"
                type="submit"
                disabled={!newUrl}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                Add Connection Link
              </button>
            </form>

            {/* Existing social list */}
            <div className="space-y-2 pt-2">
              <p className="text-xs font-bold text-slate-600 dark:text-slate-400">Current Links ({cardData.socialLinks.length})</p>
              
              {cardData.socialLinks.length === 0 ? (
                <div className="text-xs text-slate-400 italic text-center py-4 border border-dashed rounded-xl">
                  No active social channels connected. Add one above!
                </div>
              ) : (
                <div className="space-y-2">
                  {cardData.socialLinks.map(link => (
                    <div 
                      id={`social-link-row-${link.id}`}
                      key={link.id}
                      className="flex items-center justify-between p-3 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl hover:shadow-sm transition-all"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-200 capitalize">{link.platform}</span>
                        <span className="text-[10px] text-slate-400 truncate max-w-[180px]">{link.url}</span>
                      </div>
                      <button
                        id={`btn-remove-social-${link.id}`}
                        type="button"
                        onClick={() => handleRemoveSocial(link.id)}
                        className="p-1.5 hover:bg-red-50 dark:hover:bg-red-950/20 text-slate-400 hover:text-red-500 rounded-lg transition-all"
                        title="Remove link"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= PORTFOLIO PANEL ================= */}
        {activeTab === 'portfolio' && (
          <div id="editor-panel-portfolio" className="space-y-5 animate-fadeIn">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-blue-500" />
              Portfolio & Featured Projects
            </h3>
            
            {/* Quick add project form */}
            <form onSubmit={handleAddPortfolio} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Feature New Item</p>
              
              <div className="space-y-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Project / Asset Title</label>
                  <input
                    id="input-editor-project-title"
                    type="text"
                    placeholder="e.g. Distributed Ledger Platform"
                    value={portfolioTitle}
                    onChange={e => setPortfolioTitle(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Summary / Description</label>
                  <textarea
                    id="input-editor-project-desc"
                    placeholder="Describe what you built or achieved, and its impact..."
                    value={portfolioDesc}
                    onChange={e => setPortfolioDesc(e.target.value)}
                    rows={2}
                    className="w-full text-xs p-2.5 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white resize-none"
                  />
                </div>
              </div>

              <button
                id="btn-add-portfolio"
                type="submit"
                disabled={!portfolioTitle || !portfolioDesc}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                Featured Project
              </button>
            </form>

            {/* List featured projects */}
            <div className="space-y-2 pt-2">
              <p className="text-xs font-bold text-slate-600 dark:text-slate-400">Featured Portfolio ({cardData.portfolioItems.length})</p>
              
              {cardData.portfolioItems.length === 0 ? (
                <div className="text-xs text-slate-400 italic text-center py-4 border border-dashed rounded-xl">
                  No portfolio showcases featured. Add one above!
                </div>
              ) : (
                <div className="space-y-2.5">
                  {cardData.portfolioItems.map(item => (
                    <div 
                      id={`portfolio-item-card-${item.id}`}
                      key={item.id}
                      className="p-3 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl flex items-start justify-between gap-3 hover:shadow-sm transition-all"
                    >
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{item.title}</h4>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
                      </div>
                      <button
                        id={`btn-remove-portfolio-${item.id}`}
                        type="button"
                        onClick={() => handleRemovePortfolio(item.id)}
                        className="p-1 hover:bg-red-50 dark:hover:bg-red-950/20 text-slate-400 hover:text-red-500 rounded-lg transition-all flex-shrink-0"
                        title="Delete project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
