// src/components/AppSidebar.tsx
import React, { useEffect, useState } from 'react';
import { Home, Map, BookOpen, Trophy, User, Cpu, Edit2 } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from '../components/ui/sidebar';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { useAppSelector } from '../store/hooks';
import { selectUserName, selectProgressStats, selectQuizAverage } from '../store/selectors/userStats';
import Modal from './Modal';

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: BookOpen, label: 'ML Journey', path: '/ml-introduction' },
  { icon: Cpu, label: 'Practical Journey', path: '/practice' },
  { icon: Map, label: 'Learning Path', path: '/roadmap' },
  { icon: Trophy, label: 'Achievements', path: '/achievements' },
];

export function AppSidebar() {
  const { state, setOpen } = useSidebar(); // <-- use provider's setter
  const location = useLocation();

  // Detect small screens (<= 1024px)
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1600px)');
    const update = () => setIsSmallScreen(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Keep provider state in sync with screen size:
  // collapse on small screens, expand otherwise.
  useEffect(() => {
    setOpen(!isSmallScreen);
  }, [isSmallScreen, setOpen]);

  const isCollapsed = state === 'collapsed';

  const [editingName, setEditingName] = useState(false);
  const userName = useAppSelector(selectUserName) || 'User';
  const { avg, completed, total } = useAppSelector(selectProgressStats);
  const quizAvg = useAppSelector(selectQuizAverage);

  const handleCancelEdit = () => setEditingName(false);

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-border/50 bg-gradient-to-b transition-[width] duration-200"
    // NOTE: Do NOT add w-16 / w-64 here; the width is controlled by CSS variables from SidebarProvider.
    >
      <SidebarHeader className="p-4 border-b border-border/50">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-hero rounded-xl flex items-center justify-center shadow-lg">
              <NavLink
                to={"/"}

              >
                <img src="./assets/audio.png" alt="Logo" className="w-6 h-6" />
              </NavLink>
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-hero bg-clip-text ">
                  Audio Noise Removal Trainer
                </span>
              </div>
            )}
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {!isCollapsed && (
          <SidebarGroup className="px-4 py-3">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 space-y-3">
              <div className="flex items-start gap-1">
                <div className="bg-gradient-hero rounded-full flex items-start justify-start">
                  <User />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-base font-semibold truncate">{userName}</p>
                    <button onClick={() => setEditingName(v => !v)} title="Switch user">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {avg < 40 ? 'Beginner' : avg < 75 ? 'Intermediate' : 'Advanced'}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground font-medium">Progress</span>
                  <Badge variant="secondary" className="text-sm font-semibold">{avg}%</Badge>
                </div>
                <Progress value={avg} className="h-2" />
              </div>
            </div>
          </SidebarGroup>
        )}

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton asChild tooltip={isCollapsed ? item.label : undefined}>
                    <NavLink
                      to={item.path}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${location.pathname === item.path
                          ? 'bg-primary/10 text-primary font-medium shadow-sm'
                          : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                        }`}
                    >
                      <item.icon className="w-4 h-4 flex-shrink-0" />
                      {!isCollapsed && <span className="font-medium">{item.label}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {!isCollapsed && (
          <SidebarGroup className="mt-auto">
            <SidebarGroupLabel>Quick Stats</SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="px-3 space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Modules Completed</span>
                  <span className="font-medium">{completed}/{total}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Quiz Score Avg</span>
                  <span className="font-medium text-green-600">{quizAvg}%</span>
                </div>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border/50">
        {!isCollapsed && (
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Keep learning, keep growing! 🚀</p>
          </div>
        )}
      </SidebarFooter>

      <Modal isOpen={editingName} onCancel={handleCancelEdit} />
    </Sidebar>
  );
}
