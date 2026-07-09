import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CreditCard, Activity, Download, RefreshCw, Sparkles, 
  ShieldCheck, HelpCircle, FileText, ArrowUpRight, Zap, RefreshCw as ResetIcon 
} from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { BusinessCardData, MockAnalytics, AnalyticsEvent } from './types';
import { INITIAL_CARD_DATA } from './constants';
import OnboardingModal from './components/OnboardingModal';
import CardPreview from './components/CardPreview';
import CardEditor from './components/CardEditor';
import NfcShareHub from './components/NfcShareHub';
import AnalyticsPanel from './components/AnalyticsPanel';

export default function App() {
  const [cardData, setCardData] = useState<BusinessCardData>(INITIAL_CARD_DATA);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isExportingFront, setIsExportingFront] = useState(false);
  const [isExportingBack, setIsExportingBack] = useState(false);

  // Initialize analytics state with starter seed data for high-fidelity presentation
  const [analytics, setAnalytics] = useState<MockAnalytics>({
    views: 42,
    scans: 12,
    clicks: 18,
    downloads: 3,
    clicksByPlatform: {
      linkedin: 8,
      github: 5,
      twitter: 3,
      website: 2,
    },
    recentEvents: [
      { timestamp: '10:42 AM', type: 'scan', detail: 'Contact QR Scanned via iOS Camera' },
      { timestamp: '09:15 AM', type: 'click', detail: 'Visited LinkedIn profile handle' },
      { timestamp: '08:30 AM', type: 'download', detail: 'Exported Contact card as high-res PNG' },
    ],
  });

  // Load saved profile data on mount
  useEffect(() => {
    const savedData = localStorage.getItem('digital_card_data');
    if (savedData) {
      try {
        setCardData(JSON.parse(savedData));
      } catch (e) {
        console.error('Failed to parse saved card data', e);
      }
    } else {
      // Trigger onboarding wizard on very first launch
      setIsOnboardingOpen(true);
    }
  }, []);

  // Helper to persist card modifications and trigger real-time updates
  const handleUpdateCard = (newData: BusinessCardData) => {
    setCardData(newData);
    localStorage.setItem('digital_card_data', JSON.stringify(newData));
    
    // Log change event
    logAnalyticsEvent('click', 'Card configuration settings updated');
  };

  // Telemetry: Log and increment analytics live on interaction!
  const logAnalyticsEvent = (type: AnalyticsEvent['type'], detail: string, platform?: string) => {
    const now = new Date();
    const timestamp = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    setAnalytics(prev => {
      const updatedClicksByPlatform = { ...prev.clicksByPlatform };
      if (platform && platform in updatedClicksByPlatform) {
        updatedClicksByPlatform[platform] += 1;
      } else if (platform) {
        updatedClicksByPlatform[platform] = 1;
      }

      return {
        views: type === 'click' && detail.includes('flip') ? prev.views + 1 : prev.views,
        scans: type === 'scan' ? prev.scans + 1 : prev.scans,
        clicks: type === 'click' && !detail.includes('flip') && !detail.includes('settings') ? prev.clicks + 1 : prev.clicks,
        downloads: type === 'download' ? prev.downloads + 1 : prev.downloads,
        clicksByPlatform: updatedClicksByPlatform,
        recentEvents: [
          { timestamp, type, detail },
          ...prev.recentEvents.slice(0, 14), // Cap at 15 logs for scrolling performance
        ],
      };
    });
  };

  // Robust Exporter Engine: flattens DOM, captures element, generates PNG/PDF cleanly
  const handleExport = async (faceId: 'card-front-face' | 'card-back-face', format: 'png' | 'pdf') => {
    const element = document.getElementById(faceId);
    if (!element) return;

    if (faceId === 'card-front-face') setIsExportingFront(true);
    else setIsExportingBack(true);

    // Create a temporary off-screen container for the clone
    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.left = '-9999px';
    container.style.top = '0px';
    // Match the standard preview dimensions or original offset size to ensure aspect ratio
    const width = element.offsetWidth || 520;
    const height = element.offsetHeight || 310;
    container.style.width = `${width}px`;
    container.style.height = `${height}px`;
    container.style.overflow = 'hidden';
    container.style.zIndex = '-9999';
    document.body.appendChild(container);

    // Clone the card face element
    const clone = element.cloneNode(true) as HTMLElement;
    
    // Override styling on the clone to prevent 3D flips, animations, or hidden states from ruining the canvas capture
    clone.style.transform = 'none';
    clone.style.transition = 'none';
    clone.style.backfaceVisibility = 'visible';
    clone.style.webkitBackfaceVisibility = 'visible';
    clone.style.position = 'relative';
    clone.style.inset = '0';
    clone.style.width = '100%';
    clone.style.height = '100%';
    clone.style.opacity = '1';
    clone.style.visibility = 'visible';
    
    // Append clone to container
    container.appendChild(clone);

    // Allow browser engine to render the off-screen clone
    await new Promise(resolve => setTimeout(resolve, 150));

    try {
      const canvas = await html2canvas(clone, {
        scale: 3, // Premium 3x scaling for sharp vector-like print results
        useCORS: true,
        backgroundColor: null,
      });

      const imgData = canvas.toDataURL('image/png');
      const docName = `${cardData.name.replace(/\s+/g, '_')}_${faceId === 'card-front-face' ? 'front' : 'back'}`;

      if (format === 'png') {
        const link = document.createElement('a');
        link.download = `${docName}.png`;
        link.href = imgData;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        // Create landscape 3.5" x 2.0" PDF document (standard business card coordinates)
        const pdf = new jsPDF({
          orientation: 'landscape',
          unit: 'in',
          format: [3.5, 2.0]
        });
        pdf.addImage(imgData, 'PNG', 0, 0, 3.5, 2.0);
        pdf.save(`${docName}.pdf`);
      }

      // Log download telemetry
      logAnalyticsEvent(
        'download', 
        `Exported ${faceId === 'card-front-face' ? 'Front' : 'Back'} card face as high-res ${format.toUpperCase()}`
      );

    } catch (err) {
      console.error('DOM capture failure', err);
    } finally {
      // Clean up the temporary off-screen container
      if (document.body.contains(container)) {
        document.body.removeChild(container);
      }
      
      if (faceId === 'card-front-face') setIsExportingFront(false);
      else setIsExportingBack(false);
    }
  };

  const handleResetProfile = () => {
    if (confirm('Are you sure you want to reset your business card profile? This will let you walk through the onboarding setup wizard again.')) {
      localStorage.removeItem('digital_card_data');
      setCardData(INITIAL_CARD_DATA);
      setIsOnboardingOpen(true);
    }
  };

  const handleOnboardingComplete = (data: BusinessCardData) => {
    setCardData(data);
    localStorage.setItem('digital_card_data', JSON.stringify(data));
    setIsOnboardingOpen(false);
    logAnalyticsEvent('click', 'Profile successfully created via wizard');
  };

  return (
    <div id="app-root" className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300 relative overflow-x-hidden">
      
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] aspect-square rounded-full bg-blue-400/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] aspect-square rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
        
        {/* ================= HEADER SECTION ================= */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 mb-6 border-b border-slate-200/60 dark:border-slate-800/60 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                Digital Business Card Generator
                <span className="text-[10px] font-bold tracking-widest text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/40 px-2 py-0.5 rounded-full uppercase">
                  v2.0
                </span>
              </h1>
              <p className="text-xs text-slate-400">Generate, customize, and write contactless smart business cards</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              id="btn-relaunch-wizard"
              onClick={() => setIsOnboardingOpen(true)}
              className="text-xs font-semibold px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 text-slate-700 dark:text-slate-300 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
              title="Launch profile configuration wizard"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />
              Onboarding Wizard
            </button>
            <button
              id="btn-app-reset"
              onClick={handleResetProfile}
              className="text-xs font-semibold px-3 py-2 bg-red-50 dark:bg-red-950/20 hover:bg-red-100/60 text-red-600 dark:text-red-400 rounded-xl transition-all flex items-center gap-1.5"
              title="Reset profile data"
            >
              <ResetIcon className="w-3.5 h-3.5" />
              Reset Data
            </button>
          </div>
        </header>

        {/* ================= BENTO GRID DASHBOARD ================= */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* ================= LEFT COLUMN: CARD CANVAS (5 cols) ================= */}
          <section className="lg:col-span-5 space-y-6">
            
            {/* Visual Card Stage */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-md relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Interactive Canvas Stage</h2>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                    <Zap className="w-3 h-3 text-emerald-500" />
                    <span>3D CARD PREVIEW</span>
                  </div>
                </div>

                {/* Primary Preview Card element */}
                <CardPreview 
                  cardData={cardData} 
                  onSocialClick={(platform) => logAnalyticsEvent('click', `Visited connected ${platform} profile`, platform)}
                />
              </div>

              {/* Download Action Matrix */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800/60 space-y-4">
                <h3 className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Export Production Files</h3>
                
                <div className="grid grid-cols-2 gap-3">
                  {/* Front Face Downloads */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Front Side</span>
                    <div className="flex gap-1.5">
                      <button
                        id="btn-export-front-png"
                        disabled={isExportingFront}
                        onClick={() => handleExport('card-front-face', 'png')}
                        className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all disabled:opacity-50"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {isExportingFront ? 'PNG...' : 'PNG'}
                      </button>
                      <button
                        id="btn-export-front-pdf"
                        disabled={isExportingFront}
                        onClick={() => handleExport('card-front-face', 'pdf')}
                        className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        PDF
                      </button>
                    </div>
                  </div>

                  {/* Back Face Downloads */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Back Side</span>
                    <div className="flex gap-1.5">
                      <button
                        id="btn-export-back-png"
                        disabled={isExportingBack}
                        onClick={() => handleExport('card-back-face', 'png')}
                        className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all disabled:opacity-50"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {isExportingBack ? 'PNG...' : 'PNG'}
                      </button>
                      <button
                        id="btn-export-back-pdf"
                        disabled={isExportingBack}
                        onClick={() => handleExport('card-back-face', 'pdf')}
                        className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        PDF
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Smart NFC write & QR Presenter Panel */}
            <NfcShareHub 
              cardData={cardData} 
              onShareLogged={(action) => logAnalyticsEvent('click', action)}
            />
          </section>

          {/* ================= RIGHT COLUMN: EDITOR & TELEMETRY (7 cols) ================= */}
          <section className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Live Configurator Panel */}
            <div className="min-h-[420px] flex-1">
              <CardEditor 
                cardData={cardData} 
                onUpdate={handleUpdateCard} 
              />
            </div>

            {/* Dynamic Telemetry Panel */}
            <div className="h-full">
              <AnalyticsPanel 
                analytics={analytics} 
              />
            </div>
          </section>

        </main>

        {/* ================= FOOTER ================= */}
        <footer className="mt-12 pt-6 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col sm:flex-row sm:justify-between items-center text-xs text-slate-400 gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Digital ID Sandbox protected by Client-Side local storage. Zero third-party telemetry leaks.</span>
          </div>
          <div>
            <span>© 2026 Contactless Smart Card Creator.</span>
          </div>
        </footer>

      </div>

      {/* Onboarding step-by-step Setup Wizard Overlay */}
      <AnimatePresence>
        {isOnboardingOpen && (
          <OnboardingModal 
            isOpen={isOnboardingOpen} 
            onComplete={handleOnboardingComplete}
            onClose={() => setIsOnboardingOpen(false)}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
