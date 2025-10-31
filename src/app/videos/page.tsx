'use client';

import { useState } from 'react';
import { PlayCircle, X } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cybersecurityVideos, type Video } from '@/lib/videos';
import { useAuth } from '@/hooks/use-auth';
import { db } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

async function logVideoWatch(userId: string, videoTitle: string) {
  'use server';
  try {
    await addDoc(collection(db, 'video_logs'), {
      userId,
      videoTitle,
      watchedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error logging video watch:', error);
    // Don't bother the user with this error
  }
}

export default function VideosPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const handleCardClick = (video: Video) => {
    setSelectedVideo(video);
    if (user) {
      logVideoWatch(user.uid, video.title);
    } else {
      toast({
        title: 'Login to track progress',
        description: 'Your video watch activity will be saved if you log in.',
      });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline glow-text">Cybersecurity Education</h1>
        <p className="text-muted-foreground">Level up your online safety knowledge with these expert videos.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cybersecurityVideos.map((video) => (
          <Card
            key={video.id}
            onClick={() => handleCardClick(video)}
            className="group relative overflow-hidden cursor-pointer bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary transition-all duration-300 transform hover:-translate-y-2 glow-border"
          >
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 transition-colors z-10 flex items-center justify-center">
              <PlayCircle className="h-16 w-16 text-white/70 group-hover:text-white group-hover:scale-110 transition-transform" />
            </div>
            <img
              src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
              alt={video.title}
              className="object-cover w-full h-48 transition-transform group-hover:scale-105"
            />
            <CardHeader>
              <CardTitle className="font-headline text-lg text-primary">{video.title}</CardTitle>
              <CardDescription className="text-sm">{video.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedVideo} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl h-auto bg-background/80 backdrop-blur-lg border-primary/30">
          <DialogHeader>
            <DialogTitle className="font-headline text-primary">{selectedVideo?.title}</DialogTitle>
          </DialogHeader>
          <div className="aspect-video">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${selectedVideo?.youtubeId}?autoplay=1`}
              title={selectedVideo?.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-md"
            ></iframe>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
