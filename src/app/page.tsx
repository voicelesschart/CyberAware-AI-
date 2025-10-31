import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  Video,
  BotMessageSquare,
  BarChart,
  ScanLine,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { MainNav } from '@/components/main-nav';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: <ScanLine className="h-10 w-10 text-primary" />,
    title: 'Malicious Link Detection',
    description: 'Scan any URL to detect phishing, malware, and other online threats in real-time.',
  },
  {
    icon: <Video className="h-10 w-10 text-primary" />,
    title: 'Cybersecurity Education',
    description: 'Watch curated YouTube videos to learn about online safety, from spotting scams to securing accounts.',
  },
  {
    icon: <BotMessageSquare className="h-10 w-10 text-primary" />,
    title: 'AI Cyber Guide',
    description: 'Ask our AI-powered chatbot anything about cybersecurity and get instant, helpful answers.',
  },
  {
    icon: <BarChart className="h-10 w-10 text-primary" />,
    title: 'Personalized Dashboard',
    description: 'Track your scanned links and learning progress with detailed analytics and history.',
  },
];

export default function HomePage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <div className="flex min-h-screen flex-col">
      <MainNav />
      <main className="flex-1">
        <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover object-center brightness-50"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="relative z-10 container px-4 md:px-6">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-secondary glow-text">
              CyberAware AI
            </h1>
            <p className="mt-4 max-w-[700px] mx-auto text-lg text-muted-foreground md:text-xl">
              Scan links. Learn. Stay protected.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="glow-border">
                <Link href="/scan">Scan a Link</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="glow-border-purple">
                <Link href="/videos">Watch Videos</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-primary">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline glow-text-purple">A Fortress of Digital Protection</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  CyberAware AI provides a comprehensive suite of tools to safeguard your digital life, powered by cutting-edge AI.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4 mt-12">
              {features.map((feature, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
                  <CardHeader className="flex flex-col items-center text-center">
                    <div className="mb-4 rounded-full bg-primary/10 p-3 glow-border">{feature.icon}</div>
                    <CardTitle className="font-headline text-xl text-primary">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center text-muted-foreground">
                    {feature.description}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="py-6 border-t border-border/40">
        <div className="container text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} CyberAware AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
