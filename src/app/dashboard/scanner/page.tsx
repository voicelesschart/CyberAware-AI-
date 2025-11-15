
'use client';
import { useState } from 'react';
import { UrlScanner } from '@/components/dashboard/url-scanner';

export default function ScannerPage() {
    const [totalScans, setTotalScans] = useState(0);
    const [lastScan, setLastScan] = useState<any>(null);
  return (
    <div>
        <header className="space-y-2 mb-8">
            <h1 className="text-4xl font-bold font-headline glow-text tracking-wider">
                URL Scanner
            </h1>
            <p className="text-muted-foreground text-lg">
                Paste a link below and our AI will check if it's safe to visit.
            </p>
        </header>
        <UrlScanner setTotalScans={setTotalScans} setLastScan={setLastScan} />
    </div>
  );
}
