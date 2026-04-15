import React, { Suspense } from 'react';
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { LoadingScreen } from "@/components/ui/loading-screen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Teams } from "@/components/sections/Teams";
import { MatchSchedule } from "@/components/sections/MatchSchedule";
import { TrainingFacility } from "@/components/sections/TrainingFacility";
import { Achievements } from "@/components/sections/Achievements";
import { ContentCreators } from "@/components/sections/ContentCreators";
import { Sponsors } from "@/components/sections/Sponsors";
import { Contact } from "@/components/sections/Contact";
import { AdminPage } from "@/admin/AdminPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

function Home() {
  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground flex flex-col">
      <LoadingScreen />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Teams />
        <MatchSchedule />
        <TrainingFacility />
        <Achievements />
        <ContentCreators />
        <Sponsors />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/admin" component={AdminPage} />
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
