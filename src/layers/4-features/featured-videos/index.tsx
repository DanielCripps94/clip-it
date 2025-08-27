"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Video {
  id: string;
  title: string;
  thumbnailUrl: string;
}

export default function FeaturedVideos() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Fetch featured videos here
    // This is a placeholder, replace with actual API call
    setVideos([
      {
        id: "1",
        title: "Epic Gaming Moments",
        thumbnailUrl: "/placeholder.svg?height=300&width=533",
      },
      {
        id: "2",
        title: "Pro Gamer Showdown",
        thumbnailUrl: "/placeholder.svg?height=300&width=533",
      },
      {
        id: "3",
        title: "Top 10 Gaming Fails",
        thumbnailUrl: "/placeholder.svg?height=300&width=533",
      },
    ]);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % videos.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + videos.length) % videos.length
    );
  };

  if (videos.length === 0) return null;

  return (
    <div className="relative">
      <Card className="overflow-hidden bg-gray-800 border-gray-700">
        <CardContent className="p-0">
          <div className="relative h-[300px]">
            {videos.map((video, index) => (
              <div
                key={video.id}
                className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ${
                  index === currentIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={video.thumbnailUrl || "/placeholder.svg"}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-gray-900 to-transparent">
                  <h3 className="text-white text-xl font-bold">
                    {video.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <Button
        variant="outline"
        size="icon"
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-gray-800 text-white border-gray-700 hover:bg-gray-700"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-gray-800 text-white border-gray-700 hover:bg-gray-700"
        onClick={nextSlide}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
