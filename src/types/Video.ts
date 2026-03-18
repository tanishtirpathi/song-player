export type Video = {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
  publishedAt?: string;
};

export type RelatedVideosProps = {
  videos: Video[];
  selectedVideoId: string | null;
  onSelectVideo: (videoId: string) => void;
};
export type VideoCardProps = {
  video: Video;
  isActive: boolean;
  onSelect: (videoId: string) => void;
};