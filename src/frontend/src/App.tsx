import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import type React from "react";
import ForexDashboard from "./components/forex/ForexDashboard";

const App: React.FC = () => {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <ForexDashboard />
      <Toaster position="top-right" richColors />
    </ThemeProvider>
  );
};

export default App;
