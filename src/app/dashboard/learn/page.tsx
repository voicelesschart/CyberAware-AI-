
import { Learn } from '@/components/dashboard/learn';

export default function LearnPage() {
  return (
     <div>
        <header className="space-y-2 mb-8">
            <h1 className="text-4xl font-bold font-headline glow-text tracking-wider">
                Learning Hub
            </h1>
            <p className="text-muted-foreground text-lg">
                Browse our collection of tips to stay safe online.
            </p>
        </header>
        <Learn />
    </div>
  );
}
