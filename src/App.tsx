// src/App.tsx
import { Provider } from 'react-redux';
import { store } from './store';
import { UserProvider, useUser } from './user/UserContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from './components/ui/tooltip';
import { BrowserRouter,HashRouter ,Routes, Route, Outlet, Link } from 'react-router-dom';
import { SidebarProvider, SidebarInset, SidebarTrigger } from './components/ui/sidebar';
import { AppSidebar } from './components/AppSidebar';
import RouteSync from './components/RouteSync';
import Roadmap from './pages/Roadmap';
import AuthGate from './components/AuthGate';
import RequireName from './components/RequireName';
import QuizMaster from './pages/QuizMaster';
import MLIntroductionPage from './pages/MLIntroductionPage';
import NotFound from './pages/NotFound';
import Hub from './pages/Hub';
import Tasks from './pages/Tasks';
import Settings from './pages/Settings';
import Achievements from './pages/Achievements';
import Progress from './pages/Progress';
import Practice from './pages/Practice';
import Simulation from './pages/Simulation';
import Next from './pages/Next';
import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { useFileBackedUser } from './app/useFileBackedUser';
import { useAppDispatch } from './store/hooks';
import { logout } from './store/userThunks';

const RouterImpl = import.meta.env.PROD ? HashRouter : BrowserRouter;


const queryClient = new QueryClient();

// src/App.tsx
// ...
const AppLayout = () => {
  const { setUserName } = useUser();
  const dispatch = useAppDispatch();
  const handleLogout = () => {
    setUserName(null);
    <AuthGate />;
  };

  return (
    <SidebarProvider>
      {/* Use grid so column 2 always fills the rest of whatever width column 1 (Sidebar) is */}
      <div className="grid min-h-screen w-full grid-cols-[auto_1fr] overflow-hidden">
        {/* Sidebar column (auto width – your AppSidebar already toggles w-16/w-64) */}
        <AppSidebar />

        {/* Content column */}
        <SidebarInset className="min-w-0 flex flex-col">
          {/* If you want a top bar with a manual trigger later, uncomment this header */}
          {/* <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
            <SidebarTrigger className="-ml-1" />
            <div className="flex-1" />
          </header> */}

          {/* MAIN */}
          <main className="flex-1 min-w-0 flex  justify-center">
            <Outlet />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};


const Bootstrap = () => {
  // const { userName } = useUser();
  useFileBackedUser(); // hydrate + autosave
  return null;
};

const App = () => (

  <Provider store={store}>
    <UserProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <RouterImpl>
            <Bootstrap />
            <AuthGate /> {/* Always shows if userName is null */}
            <RouteSync />
            <Routes>
              {/* Public home (can show prompt overlay if userName null) */}
              <Route path="/" element={<Hub />} />

              {/* Protected routes */}
              <Route element={<RequireName />}>
                <Route element={<AppLayout />}>
                  <Route path="/roadmap" element={<Roadmap />} />
                  <Route path="/quizmaster" element={<QuizMaster />} />
                  <Route path="/ml-introduction" element={<MLIntroductionPage />} />
                  <Route path="/tasks" element={<Tasks />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/achievements" element={<Achievements />} />
                  <Route path="/progress" element={<Progress />} />
                  <Route path="/practice" element={<Practice />} />
                  <Route path="/simulation" element={<Simulation />} />
                  <Route path="/next" element={<Next />} />
                </Route>
                <Route path="/hub" element={<Hub />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </RouterImpl>
        </TooltipProvider>
      </QueryClientProvider>
    </UserProvider>
  </Provider>
);

export default App;
