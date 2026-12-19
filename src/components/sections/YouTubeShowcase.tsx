import React from 'react';
import { ExternalLink } from 'lucide-react';
import { portfolioConfig } from '../../data/portfolio.config';
import { Badge } from '../ui/Badge';
import { YoutubeIcon } from '../ui/Icons';
import { YouTubeChannelPlayer } from '../ui/YouTubeChannelPlayer';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const YouTubeShowcase: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();
  const channel = portfolioConfig.youtubeChannel;

  if (!channel) return null;

  return (
    <section
      id="youtube"
      className="py-16 sm:py-24 bg-[#08090d] border-b border-border-subtle relative overflow-hidden"
    >
      {/* Subtle Ambient Red Glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[760px] h-[360px] rounded-full pointer-events-none opacity-15 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 0, 0, 0.35) 0%, rgba(0, 240, 255, 0.08) 60%, transparent 80%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          ref={ref}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10 motion-base ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-200'
          }`}
        >
          <div className="space-y-3 max-w-2xl">
            <Badge variant="highlight" className="w-fit">
              <span className="inline-flex items-center gap-1.5">
                <YoutubeIcon className="w-3.5 h-3.5 text-[#FF0000]" />
                <span>YOUTUBE CHANNEL // {channel.handle}</span>
              </span>
            </Badge>
            <h2 className="heading-3 text-white tracking-tight">
              {channel.channelName} — AWS &amp; Cloud Tutorials
            </h2>
            <p className="body-3 text-[#A1A1A1]">
              {channel.tagline}
            </p>
          </div>

          <a
            href={channel.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF0000] hover:bg-[#dc2626] text-white font-mono text-xs uppercase tracking-wider font-semibold shadow-[0_0_24px_rgba(255,0,0,0.28)] transition-all shrink-0 self-start md:self-auto"
          >
            <YoutubeIcon className="w-4 h-4" />
            <span>Open {channel.handle}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Enlarged Theater Player Container */}
        <div className="bg-surface-900/90 border border-border-strong rounded-3xl p-5 sm:p-8 shadow-2xl backdrop-blur-md relative overflow-hidden">
          <div
            className="absolute top-0 left-0 right-0 h-1"
            style={{
              background:
                'linear-gradient(90deg, transparent, #FF0000, transparent)',
            }}
          />
          <YouTubeChannelPlayer channel={channel} />
        </div>
      </div>
    </section>
  );
};

export default YouTubeShowcase;
