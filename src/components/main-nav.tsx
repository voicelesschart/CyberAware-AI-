'use client';

import Link from 'next/link';
import { Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/firebase/auth/auth-provider';

export function MainNav({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  const { user, signOut, loading } = useAuth();
  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        className
      )}
      {...props}
    >
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="mr-4 flex w-full justify-between items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Shield className="h-6 w-6 text-primary glow-text" />
            <span className="font-bold font-headline text-lg text-primary glow-text">
              CyberAware AI
            </span>
          </Link>
          <nav className="flex items-center gap-4">
            {!loading && (
              <>
                {user ? (
                  <Button variant="ghost" onClick={signOut}>Sign Out</Button>
                ) : (
                  <>
                    <Button asChild variant="ghost">
                       <Link href="/login">Login</Link>
                    </Button>
                    <Button asChild>
                       <Link href="/signup">Sign Up</Link>
                    </Button>
                  </>
                )}
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
