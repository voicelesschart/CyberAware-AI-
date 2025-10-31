import { MainNav } from '@/components/main-nav';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <MainNav />
      <main className="flex-1 flex flex-col items-center justify-center text-center p-4 animated-gradient-bg">
        <div className="relative z-10 container px-4 md:px-6">
          <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-secondary glow-text">
            Welcome to CyberAware AI
          </h1>
          <p className="mt-4 max-w-[700px] mx-auto text-lg text-muted-foreground md:text-xl">
            Your Cybersecurity Awareness Companion.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="glow-border">
              <Link href="/login">Login</Link>
            </Button>
             <Button asChild size="lg" variant="secondary" className="glow-border-purple">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </main>
      <footer className="py-6 border-t border-border/40">
        <div className="container text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} CyberAware AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
