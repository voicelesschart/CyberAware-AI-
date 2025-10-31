'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ScanLine,
  Video,
  BotMessageSquare,
  Shield,
  Contact,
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

const navItems = [
  { href: '/dashboard', icon: <LayoutDashboard />, label: 'Dashboard' },
  { href: '/scan', icon: <ScanLine />, label: 'Scan Link' },
  { href: '/videos', icon: <Video />, label: 'Videos' },
  { href: '/chatbot', icon: <BotMessageSquare />, label: 'AI Cyber Guide' },
  { href: '/contact', icon: <Contact />, label: 'Contact' },
];

export default function AppSidebar() {
  const pathname = usePathname();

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
        <p className="text-xs text-center text-muted-foreground">
          © {new Date().getFullYear()} CyberAware AI
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
