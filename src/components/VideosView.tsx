import React from 'react';
import { ExternalLink, PlayCircle } from 'lucide-react';
import type { YoutubeResource } from '../types/study';

interface VideosViewProps {
  videos: YoutubeResource[];
  deckTitle: string;
}

export const VideosView: React.FC<VideosViewProps> = ({
  videos,
  deckTitle,
}) => {
  return (
    <section aria-labelledby="videos-heading" className="space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Visual Video Guides · {videos.length} recommended lessons
        </p>
        <h2
          id="videos-heading"
          className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
        >
          Recommended YouTube Walkthroughs
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">
          Curated video tutorials and visual animations matched to the trickiest concepts inside <span className="font-medium text-slate-800">{deckTitle}</span>.
        </p>
      </div>

      {videos.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            No video guides generated yet
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Upload a PDF to automatically discover matching YouTube explanations.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {videos.map((video, index) => (
            <article
              key={video.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                  <span>
                    0{index + 1} · {video.topicMatch}
                  </span>
                  <span className="tabular-nums shrink-0">{video.durationHint}</span>
                </div>

                <h3 className="mt-3 text-lg font-semibold leading-snug text-slate-900">
                  {video.title}
                </h3>

                <p className="mt-1 text-xs font-medium text-slate-500">
                  {video.channel}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {video.whyWatch}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-medium text-slate-500">
                  {video.isDirectVideo ? 'Direct YouTube Link' : 'YouTube Topic Search'}
                </span>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-sky-700 whitespace-nowrap shrink-0"
                >
                  <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {video.isDirectVideo ? 'Watch on YouTube' : 'Find on YouTube'}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
