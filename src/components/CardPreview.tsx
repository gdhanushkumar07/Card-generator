import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, Phone, Globe, MapPin, Linkedin, Github, Twitter, 
  Instagram, Youtube, ExternalLink, RefreshCw, Layers, CheckCircle2 
} from 'lucide-react';
import { BusinessCardData, TemplateId, FontStyle } from '../types';

interface CardPreviewProps {
  cardData: BusinessCardData;
  onSocialClick?: (platform: string) => void;
}

export default function CardPreview({ cardData, onSocialClick }: CardPreviewProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const { name, pronouns, title, company, bio, avatarUrl, email, phone, website, location, socialLinks, themeSettings } = cardData;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  // Helper to resolve font styling classes
  const getFontClass = (font: FontStyle) => {
    switch (font) {
      case 'serif': return 'font-serif';
      case 'mono': return 'font-mono';
      case 'display': return 'font-display font-bold tracking-tight';
      default: return 'font-sans';
    }
  };

  // Helper to resolve border radius
  const getRadiusClass = (radius: string) => {
    switch (radius) {
      case 'none': return 'rounded-none';
      case 'md': return 'rounded-lg';
      case 'full': return 'rounded-[2rem]';
      default: return 'rounded-2xl'; // xl
    }
  };

  // Render social icon by platform name
  const renderSocialIcon = (platform: string, className = "w-4 h-4") => {
    switch (platform.toLowerCase()) {
      case 'linkedin': return <Linkedin className={className} />;
      case 'github': return <Github className={className} />;
      case 'twitter': return <Twitter className={className} />;
      case 'instagram': return <Instagram className={className} />;
      case 'youtube': return <Youtube className={className} />;
      default: return <Globe className={className} />;
    }
  };

  // Render texture overlay
  const renderTextureOverlay = () => {
    switch (themeSettings.texturePattern) {
      case 'grid':
        return (
          <div className="absolute inset-0 pointer-events-none opacity-25 dark:opacity-35" 
               style={{ backgroundImage: 'linear-gradient(to right, rgba(128,128,128,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(128,128,128,0.12) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        );
      case 'dots':
        return (
          <div className="absolute inset-0 pointer-events-none opacity-30 dark:opacity-40"
               style={{ backgroundImage: 'radial-gradient(rgba(128,128,128,0.2) 1.2px, transparent 1.2px)', backgroundSize: '14px 14px' }} />
        );
      case 'glassmorphism':
        return (
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/10 via-transparent to-white/10 backdrop-blur-[0.5px] border border-white/10" />
        );
      case 'gradient':
        return (
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-gradient-to-tr from-purple-500/10 via-blue-500/5 to-pink-500/10" />
        );
      default:
        return null;
    }
  };

  // Safe QR Code generation pointing to a simulated profile or their website
  const qrDataUrl = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(website || 'https://google.com')}&color=${themeSettings.primaryColor.replace('#', '')}&bgcolor=${themeSettings.backgroundColor.replace('#', '')}`;

  // Layout Styles based on template ID
  const cardBgStyle = {
    backgroundColor: themeSettings.backgroundColor,
    color: themeSettings.textColor,
    borderColor: themeSettings.primaryColor + '30',
  };

  const primaryAccentText = {
    color: themeSettings.primaryColor,
  };

  const primaryAccentBg = {
    backgroundColor: themeSettings.primaryColor,
  };

  const borderAccentStyle = {
    borderColor: themeSettings.primaryColor,
  };

  const textStyleClass = getFontClass(themeSettings.fontStyle);
  const roundedClass = getRadiusClass(themeSettings.borderRadius);

  // Card size is 520px x 310px (Standard ratio with high fidelity)
  return (
    <div id="card-preview-section" className="flex flex-col items-center py-6">
      {/* Dynamic 3D flip wrapper */}
      <div 
        id="card-3d-scene"
        className="w-full max-w-[520px] aspect-[1.68/1] cursor-pointer group"
        style={{ perspective: '1200px' }}
        onClick={handleFlip}
      >
        <motion.div
          id="card-rotator"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full h-full select-none"
        >
          {/* ================= CARD FRONT ================= */}
          <div
            id="card-front-face"
            style={{ 
              ...cardBgStyle, 
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(0deg)',
              zIndex: isFlipped ? 0 : 10,
              pointerEvents: isFlipped ? 'none' : 'auto',
            }}
            className={`absolute inset-0 w-full h-full p-6 md:p-8 flex flex-col justify-between border shadow-xl transition-all duration-300 overflow-hidden ${roundedClass} ${textStyleClass}`}
          >
            {renderTextureOverlay()}

            {/* Template Specific Top Accent Design */}
            {themeSettings.templateId === 'tech-dark' && (
              <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden pointer-events-none">
                <div className="absolute top-[-40px] right-[-40px] w-20 h-20 rotate-45" style={primaryAccentBg} />
              </div>
            )}
            {themeSettings.templateId === 'bold-brutalist' && (
              <div className="absolute inset-0 border-r-8 border-b-8 pointer-events-none" style={{ borderColor: themeSettings.primaryColor }} />
            )}
            {themeSettings.templateId === 'corporate-elite' && (
              <div className="absolute inset-2 border pointer-events-none opacity-30" style={{ borderColor: themeSettings.primaryColor }} />
            )}

            {/* Top row */}
            <div className="flex justify-between items-start z-10">
              <div className="flex gap-4 items-center">
                <div className="relative">
                  <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden border-2 shadow-inner`} style={borderAccentStyle}>
                    <img 
                      id="card-front-avatar"
                      src={avatarUrl} 
                      alt={name} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                      crossOrigin={avatarUrl.startsWith('data:') ? undefined : "anonymous"}
                    />
                  </div>
                  {themeSettings.templateId === 'creative-aura' && (
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-pink-500 border-2 border-white flex items-center justify-center text-[10px] text-white">✨</span>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="text-lg md:text-xl font-bold tracking-tight leading-none text-slate-900 dark:text-white" style={{ color: themeSettings.textColor }}>
                      {name}
                    </h3>
                    {pronouns && (
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                        {pronouns}
                      </span>
                    )}
                  </div>
                  <p className="text-xs md:text-sm font-medium mt-1 opacity-90" style={primaryAccentText}>
                    {title}
                  </p>
                  <p className="text-[10px] md:text-xs font-semibold uppercase tracking-wider opacity-60">
                    {company}
                  </p>
                </div>
              </div>

              {/* Template Logo / Icon placeholder */}
              <div className="text-right">
                <div className="text-xs font-extrabold tracking-widest uppercase opacity-40">
                  {company ? company.split(' ')[0] : 'NFC'}
                </div>
                <div className="w-2.5 h-2.5 rounded-full ml-auto mt-1" style={primaryAccentBg} />
              </div>
            </div>

            {/* Middle Bio Section (Hidden or condensed in certain designs to stay super clean) */}
            <div className="my-2 text-xs opacity-75 line-clamp-2 leading-relaxed max-w-[85%] z-10">
              {bio || "Tap to customize this card's details and aesthetics."}
            </div>

            {/* Bottom details row */}
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800/40 text-[10px] md:text-xs font-medium z-10">
              {email && (
                <div className="flex items-center gap-1.5 truncate">
                  <Mail className="w-3.5 h-3.5 opacity-60 flex-shrink-0" style={primaryAccentText} />
                  <span className="truncate">{email}</span>
                </div>
              )}
              {phone && (
                <div className="flex items-center gap-1.5 truncate">
                  <Phone className="w-3.5 h-3.5 opacity-60 flex-shrink-0" style={primaryAccentText} />
                  <span className="truncate">{phone}</span>
                </div>
              )}
              {website && (
                <div className="flex items-center gap-1.5 truncate col-span-1">
                  <Globe className="w-3.5 h-3.5 opacity-60 flex-shrink-0" style={primaryAccentText} />
                  <span className="truncate">{website.replace('https://', '').replace('http://', '')}</span>
                </div>
              )}
              {location && (
                <div className="flex items-center gap-1.5 truncate">
                  <MapPin className="w-3.5 h-3.5 opacity-60 flex-shrink-0" style={primaryAccentText} />
                  <span className="truncate">{location}</span>
                </div>
              )}
            </div>
          </div>

          {/* ================= CARD BACK ================= */}
          <div
            id="card-back-face"
            style={{ 
              ...cardBgStyle, 
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              zIndex: isFlipped ? 10 : 0,
              pointerEvents: isFlipped ? 'auto' : 'none',
            }}
            className={`absolute inset-0 w-full h-full p-6 flex flex-col justify-between border shadow-xl transition-all duration-300 overflow-hidden ${roundedClass} ${textStyleClass}`}
          >
            {renderTextureOverlay()}

            {/* Creative Accent circles on back */}
            {themeSettings.templateId === 'creative-aura' && (
              <>
                <div className="absolute bottom-[-20px] left-[-20px] w-24 h-24 rounded-full bg-blue-400/10 blur-xl" />
                <div className="absolute top-[-20px] right-[-20px] w-24 h-24 rounded-full bg-purple-400/10 blur-xl" />
              </>
            )}

            <div className="flex justify-between items-center h-full gap-4 z-10">
              {/* Back Left details */}
              <div className="flex-1 flex flex-col justify-between h-full py-1">
                <div>
                  <h4 className="text-md font-bold tracking-tight" style={{ color: themeSettings.textColor }}>
                    Connect with {name.split(' ')[0]}
                  </h4>
                  <p className="text-[10px] opacity-75 mt-0.5">Scan QR to save contact card or click to visit profiles</p>
                </div>

                {/* Social links grid */}
                <div className="my-3 flex flex-wrap gap-2">
                  {socialLinks.length === 0 ? (
                    <div className="text-[10px] text-slate-400 italic">No social links added yet.</div>
                  ) : (
                    socialLinks.map(link => (
                      <button
                        id={`card-social-btn-${link.id}`}
                        key={link.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent flipping card on social tap
                          if (onSocialClick) onSocialClick(link.platform);
                          window.open(link.url, '_blank', 'noopener,noreferrer');
                        }}
                        className="w-8 h-8 rounded-lg flex items-center justify-center border hover:scale-110 active:scale-95 transition-all shadow-sm"
                        style={{ 
                          backgroundColor: themeSettings.backgroundColor === '#ffffff' ? '#f8fafc' : 'rgba(255,255,255,0.05)',
                          borderColor: themeSettings.primaryColor + '30',
                          color: themeSettings.textColor,
                        }}
                        title={`Visit ${link.label}`}
                      >
                        {renderSocialIcon(link.platform, "w-4 h-4")}
                      </button>
                    ))
                  )}
                </div>

                {/* Contact shortcut tag */}
                <div className="text-[10px] font-semibold flex items-center gap-1 opacity-70">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  <span>Verified Contact Badge</span>
                </div>
              </div>

              {/* Back Right: Smart QR Code */}
              {themeSettings.showQrCode && (
                <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-white border border-slate-100 shadow-md">
                  <div className="w-[105px] h-[105px] md:w-[115px] md:h-[115px] flex items-center justify-center overflow-hidden">
                    <img 
                      id="card-back-qr"
                      src={qrDataUrl} 
                      alt="Contact QR Code" 
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                      crossOrigin="anonymous"
                    />
                  </div>
                  <span className="text-[8px] font-semibold text-slate-500 mt-1 uppercase tracking-widest">
                    Scan Portal
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Live Helper Text */}
      <div className="mt-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 px-3 py-1.5 rounded-full select-none">
        <RefreshCw className="w-3.5 h-3.5 text-blue-500 animate-spin-slow" />
        <span>Click or Tap card above to <strong>flip</strong> between Front and Back design!</span>
      </div>
    </div>
  );
}
