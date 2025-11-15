import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/firebase/auth/auth-provider';
import Link from 'next/link';
import { Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'CyberAware AI – Your Cybersecurity Awareness Companion.',
  description: 'Scan links. Learn. Stay protected.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Orbitron:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <AuthProvider>
           <header
              className='sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'
            >
              <div className="container flex h-16 max-w-screen-2xl items-center">
                <div className="mr-4 flex w-full justify-between items-center">
                  <Link href="/" className="mr-6 flex items-center space-x-2">
                    <Shield className="h-6 w-6 text-primary glow-text" />
                    <span className="font-bold font-headline text-lg text-primary glow-text">
                      CyberAware AI
                    </span>
                  </Link>
                </div>
              </div>
            </header>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
