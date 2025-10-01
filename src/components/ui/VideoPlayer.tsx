import React, { useRef, useEffect } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';

const videoPlayerVariants = cva(
  'relative bg-black rounded-lg overflow-hidden',
  {
    variants: {
      aspectRatio: {
        '16/9': 'aspect-video',
        '4/3': 'aspect-[4/3]',
        '1/1': 'aspect-square',
        auto: '',
      },
    },
    defaultVariants: {
      aspectRatio: '16/9',
    },
  }
);

export interface VideoPlayerProps
  extends VariantProps<typeof videoPlayerVariants> {
  src: string;
  poster?: string;
  onProgress?: (progress: number) => void;
  onComplete?: () => void;
  autoPlay?: boolean;
  controls?: boolean;
  className?: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  src,
  poster,
  onProgress,
  onComplete,
  autoPlay = false,
  controls = true,
  aspectRatio,
  className,
}) => {
  const videoRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);

  useEffect(() => {
    if (!videoRef.current) return;

    const options = {
      autoplay: autoPlay,
      controls: controls,
      responsive: true,
      fluid: true,
      sources: [{
        src,
        type: 'video/mp4'
      }],
      poster,
      playbackRates: [0.5, 1, 1.25, 1.5, 2],
      controlBar: {
        children: [
          'playToggle',
          'volumePanel',
          'currentTimeDisplay',
          'timeDivider',
          'durationDisplay',
          'progressControl',
          'remainingTimeDisplay',
          'playbackRateMenuButton',
          'fullscreenToggle',
        ],
      },
    };

    playerRef.current = videojs(videoRef.current, options, function onPlayerReady() {
      console.log('Video.js player is ready');

      // Add progress tracking
      this.on('timeupdate', () => {
        const currentTime = this.currentTime?.() || 0;
        const duration = this.duration?.() || 0;
        if (duration > 0) {
          const progress = (currentTime / duration) * 100;
          onProgress?.(progress);
        }
      });

      // Add completion tracking
      this.on('ended', () => {
        onComplete?.();
      });
    });

    return () => {
      if (playerRef.current && !playerRef.current.isDisposed()) {
        playerRef.current.dispose();
      }
    };
  }, [src, poster, autoPlay, controls, onProgress, onComplete]);

  return (
    <div className={cn(videoPlayerVariants({ aspectRatio }), className)}>
      <div ref={videoRef} className="video-js vjs-big-play-centered" />
    </div>
  );
};

export { VideoPlayer, videoPlayerVariants };