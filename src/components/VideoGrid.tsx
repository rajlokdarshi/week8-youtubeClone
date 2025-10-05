import { VideoCard } from "./VideoCard";

const VIDEOS = [
  {
    image: "/photo.jpg",
    thumbImage: "/thumb.jpg",
    title: "Interstellar (Space Sounds)",
    author: "Warner Bros. UK & Ireland",
    views: "18Mn",
    timeStamp: "13 days ago",
  },
  {
    image: "/photo.jpg",
    thumbImage: "/thumb.jpg",
    title: "Interstellar (Space Sounds)",
    author: "Warner Bros. UK & Ireland",
    views: "18Mn",
    timeStamp: "13 days ago",
  },
  {
    image: "/photo.jpg",
    thumbImage: "/thumb.jpg",
    title: "Interstellar (Space Sounds)",
    author: "Warner Bros. UK & Ireland",
    views: "18Mn",
    timeStamp: "13 days ago",
  },
  {
    image: "/photo.jpg",
    thumbImage: "/thumb.jpg",
    title: "Interstellar (Space Sounds)",
    author: "Warner Bros. UK & Ireland",
    views: "18Mn",
    timeStamp: "13 days ago",
  },
];

export const VideoGrid = () => {
  return (
    <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
      {VIDEOS.map((video) => (
        <div>
          <VideoCard
            image={video.image}
            thumbImage={video.thumbImage}
            title={video.title}
            author={video.author}
            views={video.views}
            timeStamp={video.timeStamp}
          />
        </div>
      ))}
    </div>
  );
};
