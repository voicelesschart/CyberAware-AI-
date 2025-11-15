
import { Videos } from '@/components/dashboard/videos';

export default function VideosPage() {
  return (
     <div>
        <header className="space-y-2 mb-8">
            <h1 className="text-4xl font-bold font-headline glow-text tracking-wider">
                Cybersecurity Videos
            </h1>
            <p className="text-muted-foreground text-lg">
                Learn from top cybersecurity experts on YouTube.
            </p>
        </header>
        <Videos />
    </div>
  );
}
