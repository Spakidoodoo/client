// src/components/discovery/TrendingSection.jsx
import { Play, TrendingUp } from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore.js';
import TrackCard from '../common/TrackCard.jsx';

const TrendingSection = ({ data }) => {
  const playTrack = usePlayerStore((state) => state.playTrack);

  const handlePlayAll = () => {
    if (data?.tracks && data.tracks.length > 0) {
      playTrack(data.tracks[0], data.tracks, 0);
    }
  };

  if (!data?.tracks || data.tracks.length === 0) return null;

  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-6 h-6 text-emerald-500" />
          <h2 className="text-2xl font-bold text-white">Trending Now</h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handlePlayAll}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-colors font-medium"
          >
            <Play className="w-4 h-4" />
            Play All
          </button>
        </div>
      </div>

      {/* Tracks Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {data.tracks.slice(0, 12).map((track, index) => (
          <TrackCard
            key={track.id}
            track={track}
            index={index}
            queue={data.tracks}
          />
        ))}
      </div>

      {/* View All Link */}
      {data.tracks.length > 12 && (
        <div className="text-center pt-4">
          <a
            href="/trending"
            className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
          >
            View all trending tracks
          </a>
        </div>
      )}
    </section>
  );
};

export default TrendingSection;