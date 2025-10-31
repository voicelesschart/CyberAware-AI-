import { collection, getDocs, query, where, orderBy, limit } from 'firebase/firestore';
import { Shield, BarChart, FileText, CheckCircle, AlertTriangle } from 'lucide-react';
import { getAuth } from "firebase/auth";

import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AdminDashboard } from '@/components/dashboard/admin-dashboard';
import { UserDashboard } from '@/components/dashboard/user-dashboard';

async function getAdminData() {
  const scansSnapshot = await getDocs(query(collection(db, 'scans'), orderBy('checkedAt', 'desc')));
  const scans = scansSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

  const videosSnapshot = await getDocs(collection(db, 'video_logs'));
  const videoLogs = videosSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  
  const feedbackSnapshot = await getDocs(query(collection(db, 'feedback'), where('needsAdminReview', '==', true), orderBy('submittedAt', 'desc'), limit(10)));
  const feedback = feedbackSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

  return { scans, videoLogs, feedback };
}

async function getUserData(userId: string) {
    if (!userId) return { scans: [] };
    const scansSnapshot = await getDocs(query(collection(db, 'scans'), where('userId', '==', userId), orderBy('checkedAt', 'desc'), limit(50)));
    const scans = scansSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { scans };
}

// Dummy function to get user role. In a real app, this would be more secure.
// For this project, we fetch it on the client in the AuthProvider.
// This server component logic assumes we can determine role, so we'll pass it down.
async function getUserRole(userId: string): Promise<'admin' | 'user'> {
    if (!userId) return 'user';
    const userDoc = await db.collection('users').doc(userId).get();
    if (userDoc.exists && userDoc.data()?.role === 'admin') {
        return 'admin';
    }
    return 'user';
}

export default async function DashboardPage() {
  // This is a placeholder for getting the current user on the server.
  // In a real Next.js app with server-side auth, you'd get this from the session.
  // Since we use client-side auth state, we can't get it reliably here.
  // The component will be rendered on the client and will decide what to show based on useAuth hook.
  // For the purpose of building the UI, we'll conditionally render both.
  // This server component will act as a container.

  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold font-headline glow-text">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to your CyberAware AI command center.</p>
      </div>

      {/* The client component will handle role-based rendering */}
      <AdminDashboard />
      <UserDashboard />
    </div>
  );
}
