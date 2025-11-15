
'use client';
import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { getVideos } from '@/app/actions';
import { Loader2, Youtube } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';
import Image from 'next/image';

type Video = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  channelTitle: string;
};

export function Videos() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchVideos() {
      try {
        const fetchedVideos = await getVideos();
        if (fetchedVideos.length === 0) {
            setError('Could not load videos. The YouTube API key may be missing or invalid.');
        }
        setVideos(fetchedVideos);
      } catch (error) {
        console.error('Failed to fetch videos:', error);
        setError('An unexpected error occurred while fetching videos.');
      } finally {
        setLoading(false);
      }
    }
    fetchVideos();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }
  
   if (error) {
    return (
        <Card className="mt-4 border-destructive/50">
            <CardHeader>
                <CardTitle className="font-headline text-destructive">Error Loading Videos</CardTitle>
                <CardDescription>{error}</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">To enable this feature, please get a YouTube Data API v3 key from the Google Cloud Console and add it to your <code className="bg-muted px-1 py-0.5 rounded text-foreground">.env</code> file as <code className="bg-muted px-1 py-0.5 rounded text-foreground">YOUTUBE_API_KEY</code>.</p>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-primary flex items-center gap-2">
          <Youtube /> Cybersecurity Videos
        </CardTitle>
        <CardDescription>
          Learn from top cybersecurity experts on YouTube.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {videos.length > 0 ? (
          videos.map((video) => (
            <Card
              key={video.id}
              className="bg-muted/50 border-primary/20 hover:border-primary transition-all flex flex-col"
            >
              <CardHeader>
                <div className="relative aspect-video">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    className="rounded-t-lg object-cover"
                  />
                </div>
              </CardHeader>
              <CardContent className="flex-1 space-y-2">
                <CardTitle className="text-lg glow-text-purple h-12 overflow-hidden">
                  {video.title}
                </CardTitle>
                 <CardDescription className="text-xs">
                  by {video.channelTitle}
                </CardDescription>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {video.description}
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link
                    href={`https://www.youtube.com/watch?v=${video.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Youtube className="mr-2" /> Watch on YouTube
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
          <p className="text-muted-foreground col-span-full text-center">
            No videos available at the moment.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
