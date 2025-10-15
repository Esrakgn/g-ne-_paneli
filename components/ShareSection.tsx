import React from 'react';
import { UserInput, CalculationResults } from '../types';
import { TwitterIcon, FacebookIcon, LinkedInIcon } from './Icons';

interface ShareSectionProps {
  userInput: UserInput;
  results: CalculationResults;
}

const ShareSection: React.FC<ShareSectionProps> = ({ userInput, results }) => {
  const pageUrl = window.location.href;
  const shareText = `Güneş paneli hesaplayıcısı ile ${userInput.sehir}'de yıllık ${results.yearlyEnergyKwh.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} kWh enerji üretebileceğimi öğrendim! Bu harika araçla siz de potansiyelinizi keşfedin.`;
  
  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(pageUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}&quote=${encodeURIComponent(shareText)}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(pageUrl)}&title=${encodeURIComponent('Güneş Enerjisi Potansiyelimi Keşfettim!')}&summary=${encodeURIComponent(shareText)}`,
  };

  const ShareButton = ({ href, children, className }: { href: string; children: React.ReactNode, className: string }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 font-semibold text-white px-4 py-2 rounded-md transition-transform transform hover:scale-105 ${className}`}
    >
      {children}
    </a>
  );

  return (
    <section className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4 text-slate-700">💌 Sonuçları Paylaş</h2>
      <div className="flex flex-col sm:flex-row gap-4">
        <ShareButton href={shareLinks.twitter} className="bg-[#1DA1F2]">
          <TwitterIcon className="w-5 h-5" />
          <span>Twitter'da Paylaş</span>
        </ShareButton>
        <ShareButton href={shareLinks.facebook} className="bg-[#1877F2]">
          <FacebookIcon className="w-5 h-5" />
          <span>Facebook'ta Paylaş</span>
        </ShareButton>
        <ShareButton href={shareLinks.linkedin} className="bg-[#0A66C2]">
          <LinkedInIcon className="w-5 h-5" />
          <span>LinkedIn'de Paylaş</span>
        </ShareButton>
      </div>
    </section>
  );
};

export default ShareSection;
