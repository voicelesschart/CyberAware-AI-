import { collection, getDocs, query, where, orderBy, limit } from 'firebase/firestore';
import { Shield, BarChart, FileText, CheckCircle, AlertTriangle } from 'lucide-react';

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

export default async function DashboardPage() {
  // For the purpose of this demo, we'll just show the user dashboard.
  // In a real app with roles, you would fetch the user's role and conditionally render.

  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold font-headline glow-text">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to your CyberAware AI command center.</p>
      </div>
      
      {/* Since we removed auth, we'll default to the user dashboard view.
          Admin functionality can be built out separately if needed. */}
      <UserDashboard />
    </div>
  );
}
