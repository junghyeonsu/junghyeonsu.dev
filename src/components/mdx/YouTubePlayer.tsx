interface YouTubePlayerProps {
  url: string;
  width?: string | number;
  height?: string | number;
  title?: string;
}

export default function YouTubePlayer({
  url,
  width = "100%",
  height,
  title = "YouTube",
}: YouTubePlayerProps) {
  const id = url.match(
    /(?:youtu\.be\/|\/v\/|\/u\/\w\/|\/embed\/|watch\?v=|&v=)([\w-]{11})(?![\w-])/i,
  )?.[1];
  if (!id) return <a href={url}>{title}</a>;

  return (
    <iframe
      className="mx-auto my-10 block max-w-full rounded-lg border-0"
      style={{ width, height, aspectRatio: "16 / 9" }}
      src={`https://www.youtube.com/embed/${id}`}
      title={title}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  );
}
