'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ScanLine,
  Video,
  BotMessageSquare,
  Shield,
  LogOut,
  Contact,
  Home,
} from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useAuth } from '@/hooks/use-auth';
import { auth } from '@/lib/firebase';
import { Button } from './ui/button';

const navItems = [
  { href: '/dashboard', icon: <LayoutDashboard />, label: 'Dashboard' },
  { href: '/scan', icon: <ScanLine />, label: 'Scan Link' },
  { href: '/videos', icon: <Video />, label: 'Videos' },
  { href: '/chatbot', icon: <BotMessageSquare />, label: 'AI Cyber Guide' },
  { href: '/contact', icon: <Contact />, label: 'Contact' },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { user, userData } = useAuth();

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('');
  };

  return (
    <Sidebar className="border-r border-primary/10 bg-background/50">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-primary glow-text" />
          <span className="font-headline text-xl font-bold text-primary glow-text">CyberAware AI</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-4">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                className="data-[active=true]:glow-border data-[active=true]:bg-primary/10"
              >
                <Link href={item.href}>
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-primary/10">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border-2 border-primary/50">
            <AvatarImage src={user?.photoURL ?? ''} />
            <AvatarFallback className="bg-primary/20 font-bold text-primary">
              {getInitials(user?.displayName || userData?.name || 'U')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="truncate font-semibold text-sm">
              {user?.displayName || userData?.name || 'User'}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user?.email}
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => auth.signOut()} className="shrink-0">
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
