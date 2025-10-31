import Link from 'next/link';
import { Shield } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AuthForm } from '@/components/auth-form';

export default function SignupPage() {
  return (
    <Card className="w-full max-w-sm bg-card/50 backdrop-blur-lg border-primary/20">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <Shield className="h-10 w-10 text-primary glow-text" />
        </div>
        <CardTitle className="font-headline text-2xl glow-text">Create an Account</CardTitle>
        <CardDescription>
          Join CyberAware AI and start protecting your digital life.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AuthForm authType="signup" />
        <p className="mt-4 px-8 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="underline underline-offset-4 hover:text-primary">
            Login
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
