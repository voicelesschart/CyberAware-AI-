
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function Profile({ totalScans }: { totalScans: number }) {

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-primary">User Profile</CardTitle>
        <CardDescription>View your activity.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">User Status</p>
          <p className="font-semibold">Guest User</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">Total Scans</p>
          <p className="font-semibold">{totalScans}</p>
        </div>
      </CardContent>
    </Card>
  );
}
