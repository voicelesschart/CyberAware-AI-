
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/firebase';

export default function ProfilePage() {
    const { user } = useAuth();
  return (
    <div>
        <header className="space-y-2 mb-8">
            <h1 className="text-4xl font-bold font-headline glow-text tracking-wider">
                User Profile
            </h1>
            <p className="text-muted-foreground text-lg">
                View and manage your account details.
            </p>
        </header>
        <Card>
        <CardHeader>
            <CardTitle className="font-headline text-primary">Your Information</CardTitle>
            <CardDescription>Your registered account details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
            <p className="text-sm font-medium text-muted-foreground">Email Address</p>
            <p className="font-semibold">{user?.email}</p>
            </div>
             <div>
            <p className="text-sm font-medium text-muted-foreground">User ID</p>
            <p className="font-semibold text-xs">{user?.uid}</p>
            </div>
        </CardContent>
        </Card>
    </div>
  );
}
