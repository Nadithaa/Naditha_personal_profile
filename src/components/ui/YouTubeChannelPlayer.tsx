import React, { useState } from 'react';
import { Play, ExternalLink, ListVideo, Film } from 'lucide-react';
import { YouTubeChannelConfig } from '../../types';
import { YoutubeIcon } from './Icons';

interface YouTubeChannelPlayerProps {
  channel: YouTubeChannelConfig;
}

export const YouTubeChannelPlayer: React.FC<YouTubeChannelPlayerProps> = ({
  channel,
}) => {
  const [selectedVideoIdx, setSelectedVideoIdx] = useState<number>(0);
  const [playerMode, setPlayerMode] = useState<'video' | 'playlist'>('video');
  const [isIframeLoaded, setIsIframeLoaded] = useState<boolean>(false);

  const videos = channel.videos || [];
  const activeVideo = videos[selectedVideoIdx] || videos[0];

  const handleSelectVideo = (idx: number) => {
    setPlayerMode('video');
    setSelectedVideoIdx(idx);
    setIsIframeLoaded(true);
  };

  const handleTogglePlaylistMode = () => {
    setPlayerMode('playlist');
    setIsIframeLoaded(true);
  };

  const embedSrc =
    playerMode === 'playlist'
      ? `https://www.youtube-nocookie.com/embed/videoseries?list=${channel.uploadsPlaylistId}&rel=0&modestbranding=1`
      : activeVideo
        ? `https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0&modestbranding=1`
        : '';

  return (
    <div className="space-y-5 w-full">
      {/* Channel Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={channel.avatarUrl}
            alt={`${channel.channelName} channel avatar`}
            className="w-11 h-11 rounded-full object-cover border border-[#FF0000]/50 shrink-0 bg-surface-900"
            loading="lazy"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base text-white truncate">
                {channel.channelName}
              </span>
              <YoutubeIcon className="w-4 h-4 text-[#FF0000] shrink-0" />
            </div>
            <div className="font-mono text-xs text-[#888888] truncate">
              {channel.handle}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPlayerMode('video')}
            aria-pressed={playerMode === 'video'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs border transition-colors ${
              playerMode === 'video'
                ? 'bg-[#FF0000]/15 border-[#FF0000]/50 text-white'
                : 'bg-surface-900 border-white/10 text-[#888888] hover:text-white'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Videos</span>
          </button>

          <button
            type="button"
            onClick={handleTogglePlaylistMode}
            aria-pressed={playerMode === 'playlist'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs border transition-colors ${
              playerMode === 'playlist'
                ? 'bg-[#FF0000]/15 border-[#FF0000]/50 text-white'
                : 'bg-surface-900 border-white/10 text-[#888888] hover:text-white'
            }`}
          >
            <ListVideo className="w-3.5 h-3.5" />
            <span>Live Playlist</span>
          </button>

          <a
            href={`${channel.channelUrl}?sub_confirmation=1`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FF0000] hover:bg-[#dc2626] text-white font-mono text-xs font-semibold transition-colors"
          >
            <span>Subscribe</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Enlarged Theater Layout: Large Player (8 cols) + Title Queue (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Video Player */}
        <div className="lg:col-span-8 space-y-3">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl">
            {isIframeLoaded && embedSrc ? (
              <iframe
                key={embedSrc}
                src={embedSrc}
                title={
                  playerMode === 'playlist'
                    ? `${channel.channelName} Uploads Playlist`
                    : activeVideo?.title || channel.channelName
                }
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsIframeLoaded(true)}
                aria-label={`Play ${activeVideo?.title || channel.channelName}`}
                className="relative w-full h-full text-left group focus:outline-none focus:ring-2 focus:ring-[#FF0000]"
              >
                <img
                  src={activeVideo?.thumbnail}
                  alt={activeVideo?.title || channel.channelName}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15" />

                {/* Large Centered Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-[#FF0000] text-white flex items-center justify-center shadow-[0_0_40px_rgba(255,0,0,0.55)] transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-9 h-9 fill-white ml-1" />
                  </div>
                </div>

                {/* Top Channel Badge */}
                <div className="absolute top-4 left-4">
                  <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded bg-[#FF0000] text-white uppercase tracking-wider inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    {channel.channelName} • {channel.handle}
                  </span>
                </div>

                {/* Bottom Title Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-base sm:text-xl font-bold text-white tracking-tight line-clamp-2 drop-shadow-md">
                    {activeVideo?.title}
                  </p>
                </div>
              </button>
            )}
          </div>

          {/* Active Video Title Bar */}
          {playerMode === 'video' && activeVideo && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface-950/70 border border-white/10 rounded-xl p-4">
              <h4 className="text-sm sm:text-base font-semibold text-white leading-snug">
                {activeVideo.title}
              </h4>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-850 hover:bg-surface-800 border border-white/10 text-xs font-mono text-[#00f0ff] shrink-0 self-start sm:self-center transition-colors"
              >
                <span>Open on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {playerMode === 'playlist' && (
            <div className="flex flex-wrap items-center justify-between gap-2 bg-surface-950/70 border border-white/10 rounded-xl p-4 text-xs font-mono text-[#A1A1A1]">
              <span>
                Live Uploads Playlist — new videos uploaded to{' '}
                <span className="text-white">{channel.channelName}</span> appear automatically.
              </span>
              <a
                href={`https://www.youtube.com/playlist?list=${channel.uploadsPlaylistId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#00f0ff] hover:underline shrink-0"
              >
                <span>View Playlist</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>

        {/* Title-Only Video Queue */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#888888] uppercase tracking-wider px-1">
            <span>Videos ({videos.length})</span>
            <span className="text-[#FF0000] font-semibold">AWS Tutorials</span>
          </div>

          <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1 custom-scrollbar">
            {videos.map((video, idx) => {
              const isSelected = playerMode === 'video' && idx === selectedVideoIdx;
              return (
                <div
                  key={video.id}
                  className={`group flex items-center gap-2.5 p-2 rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-[#FF0000]/15 border-[#FF0000]/50 text-white'
                      : 'bg-surface-950/60 border-white/5 text-[#D4D4D8] hover:bg-surface-800 hover:border-white/15'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectVideo(idx)}
                    className="flex items-center gap-3 flex-1 min-w-0 text-left focus:outline-none focus:ring-2 focus:ring-[#FF0000] rounded-lg"
                  >
                    <div className="relative w-24 aspect-video rounded-md overflow-hidden bg-black shrink-0 border border-white/10">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div
                        className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                          isSelected
                            ? 'bg-black/45 opacity-100'
                            : 'bg-black/35 opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        <Play className="w-4 h-4 fill-white text-white" />
                      </div>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      {isSelected && (
                        <span className="inline-block font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-[#FF0000] text-white">
                          {isIframeLoaded ? 'Playing' : 'Selected'}
                        </span>
                      )}
                      <span className="block text-xs font-semibold leading-snug line-clamp-2 group-hover:text-white">
                        {video.title}
                      </span>
                    </div>
                  </button>

                  <a
                    href={`https://www.youtube.com/watch?v=${video.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${video.title} on YouTube`}
                    className="p-1.5 rounded-lg text-[#888888] hover:text-white hover:bg-white/10 shrink-0 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default YouTubeChannelPlayer;
