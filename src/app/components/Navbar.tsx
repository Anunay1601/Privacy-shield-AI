import { Shield, Sparkles } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border/50 shadow-lg shadow-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Shield className="w-8 h-8 text-primary" strokeWidth={2.5} />
              <div className="absolute -inset-1 bg-primary/20 blur-lg rounded-full -z-10" />
            </div>
            <span className="text-xl font-semibold tracking-tight">
              PrivacyShield <span className="text-primary">AI</span>
            </span>
          </div>
          
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary/10 to-purple-500/10 backdrop-blur-sm border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-foreground hidden sm:inline">
              AI-Powered Security
            </span>
            <span className="text-sm font-medium text-primary sm:hidden">
              AI
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}