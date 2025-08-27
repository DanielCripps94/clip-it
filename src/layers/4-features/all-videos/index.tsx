import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

async function getVideos() {
  // This is a placeholder, replace with actual API call
  return [
    {
      id: "1",
      title: "Fortnite Highlights",
      thumbnailUrl: "/placeholder.svg?height=150&width=267",
    },
    {
      id: "2",
      title: "Minecraft Build Showcase",
      thumbnailUrl: "/placeholder.svg?height=150&width=267",
    },
    {
      id: "3",
      title: "Call of Duty Warzone Tactics",
      thumbnailUrl: "/placeholder.svg?height=150&width=267",
    },
    {
      id: "4",
      title: "League of Legends Pro Plays",
      thumbnailUrl: "/placeholder.svg?height=150&width=267",
    },
  ];
}

export default async function AllVideos() {
  const videos = await getVideos();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {videos.map((video) => (
        <Card
          key={video.id}
          className="overflow-hidden bg-gray-800 border-gray-700"
        >
          <CardContent className="p-0">
            <img
              src={video.thumbnailUrl || "/placeholder.svg"}
              alt={video.title}
              className="w-full h-[150px] object-cover"
            />
          </CardContent>
          <CardFooter className="p-2 bg-gray-800">
            <h3 className="text-sm font-medium truncate flex-grow text-white">
              {video.title}
            </h3>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-gray-700"
            >
              <Play className="h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
