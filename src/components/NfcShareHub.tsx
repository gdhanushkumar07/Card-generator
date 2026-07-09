import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wifi, Copy, Check, QrCode, Smartphone, Sparkles, 
  Download, ArrowUpRight, CheckCircle2 
} from 'lucide-react';
import { BusinessCardData } from '../types';

interface NfcShareHubProps {
  cardData: BusinessCardData;
  onShareLogged?: (action: string) => void;
}

export default function NfcShareHub({ cardData, onShareLogged }: NfcShareHubProps) {
  const [isNfcWriting, setIsNfcWriting] = useState(false);
  const [nfcSuccess, setNfcSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showEnlargedQr, setShowEnlargedQr] = useState(false);

  // Generate real, compliant RFC 6350 vCard (.vcf) file on the fly!
  const downloadVCard = () => {
    const { name, title, company, email, phone, website, location } = cardData;
    
    const vcardContent = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${name}`,
      `ORG:${company}`,
      `TITLE:${title}`,
      `TEL;TYPE=CELL,VOICE:${phone}`,
      `EMAIL;TYPE=PREF,INTERNET:${email}`,
      `URL:${website}`,
      `ADR;TYPE=WORK:;;;${location};;;`,
      'REV:' + new Date().toISOString().replace(/[-:]/g, ''),
      'END:VCARD'
    ].join('\n');

    const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${name.replace(/\s+/g, '_')}_contact.vcf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    if (onShareLogged) onShareLogged('vCard Download');
  };

  const handleCopyLink = () => {
    const simulatedProfileLink = `${window.location.origin}/?profile=${encodeURIComponent(cardData.name)}`;
    navigator.clipboard.writeText(simulatedProfileLink);
    setCopied(true);
    if (onShareLogged) onShareLogged('Copied Profile Link');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWriteNfc = () => {
    setIsNfcWriting(true);
    setNfcSuccess(false);
    
    setTimeout(() => {
      setIsNfcWriting(false);
      setNfcSuccess(true);
      if (onShareLogged) onShareLogged('NFC Chip Written');
    }, 2800);
  };

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(cardData.website || 'https://google.com')}&color=${cardData.themeSettings.primaryColor.replace('#', '')}&bgcolor=ffffff`;

  return (
    <div id="nfc-share-hub-root" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-md flex flex-col justify-between h-full">
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
            <Smartphone className="w-4 h-4 text-blue-500" />
            NFC & Contactless Share Hub
          </h3>
          <p className="text-xs text-slate-400 mt-1">Simulate writing your card back directly into contactless physical smart stickers or sharing on standard screens.</p>
        </div>

        {/* Dynamic NFC Programmer Section */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="text-center z-10">
            {/* Pulsing NFC Radiator Visual */}
            <div className="relative flex items-center justify-center w-20 h-20 mx-auto mb-3">
              {isNfcWriting && (
                <>
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                  <span className="animate-ping absolute inline-flex h-[80%] w-[80%] rounded-full bg-blue-300 opacity-50" />
                </>
              )}
              <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                nfcSuccess ? 'bg-emerald-500 text-white' : 'bg-blue-600 text-white'
              }`}>
                {nfcSuccess ? (
                  <CheckCircle2 className="w-7 h-7" />
                ) : (
                  <Wifi className="w-7 h-7 rotate-45" />
                )}
              </div>
            </div>

            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">
              {isNfcWriting ? 'Encoding Contactless Chip...' : nfcSuccess ? 'Smart NFC sticker Written!' : 'Tap-to-Share Simulator'}
            </h4>
            <p className="text-[10px] text-slate-400 mt-1 max-w-[240px] mx-auto leading-normal">
              {isNfcWriting 
                ? 'Writing vCard standard coordinates, social channels, and credentials...' 
                : nfcSuccess 
                  ? 'Your virtual NFC sticker is fully programed. Hold near phone to instantly trigger.' 
                  : 'Transmit this digital business card to active hardware stickers/cards.'}
            </p>

            <button
              id="btn-nfc-write"
              onClick={handleWriteNfc}
              disabled={isNfcWriting}
              className={`mt-4 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 mx-auto ${
                isNfcWriting 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : nfcSuccess 
                    ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' 
                    : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isNfcWriting ? 'Simulating Write...' : nfcSuccess ? 'Re-write NFC sticker' : 'Simulate NFC Sticker Write'}
            </button>
          </div>
        </div>

        {/* QR Code and Profile Links section */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          {/* Direct vCard Download */}
          <button
            id="btn-vcard-download"
            onClick={downloadVCard}
            className="p-3 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 text-left transition-all flex flex-col justify-between group"
          >
            <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600">
              <Download className="w-4 h-4" />
            </div>
            <div className="mt-3">
              <h5 className="text-[11px] font-bold text-slate-800 dark:text-slate-200">vCard (.vcf)</h5>
              <p className="text-[9px] text-slate-400 mt-0.5">Mobile Phone contacts save</p>
            </div>
          </button>

          {/* Large Screen Presenter QR code */}
          <button
            id="btn-presenter-qr"
            onClick={() => {
              setShowEnlargedQr(true);
              if (onShareLogged) onShareLogged('Viewed Presentation QR');
            }}
            className="p-3 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 text-left transition-all flex flex-col justify-between group"
          >
            <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600">
              <QrCode className="w-4 h-4" />
            </div>
            <div className="mt-3">
              <h5 className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Presentation QR</h5>
              <p className="text-[9px] text-slate-400 mt-0.5">Enlarge for phone scan</p>
            </div>
          </button>
        </div>
      </div>

      {/* Copy link share bar at bottom */}
      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex gap-2">
          <input 
            id="input-copier-link"
            type="text" 
            readOnly 
            value={`${window.location.origin}/?profile=${encodeURIComponent(cardData.name)}`}
            className="flex-1 bg-slate-50 dark:bg-slate-800 text-[10px] p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 select-all font-mono text-slate-500"
          />
          <button
            id="btn-copy-profile-link"
            onClick={handleCopyLink}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 flex-shrink-0 ${
              copied 
                ? 'bg-emerald-600 text-white' 
                : 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Enlarged QR Presentation Overlay Modal */}
      <AnimatePresence>
        {showEnlargedQr && (
          <div 
            id="qr-overlay-modal"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
            onClick={() => setShowEnlargedQr(false)}
          >
            <motion.div
              id="qr-modal-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-sm w-full text-center relative border border-slate-100 shadow-2xl"
            >
              <h3 className="text-md font-extrabold text-slate-900 tracking-tight mb-1">Scan to Save Details</h3>
              <p className="text-xs text-slate-500 mb-6">Point your smartphone camera to access contact profile portal</p>
              
              <div className="w-64 h-64 mx-auto p-4 bg-white rounded-2xl border border-slate-100 shadow-inner flex items-center justify-center">
                <img src={qrUrl} alt="Contact QR Presentation" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>

              <div className="mt-6 flex justify-center gap-2">
                <button
                  id="btn-close-qr-modal"
                  onClick={() => setShowEnlargedQr(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
                >
                  Close Presenter
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
