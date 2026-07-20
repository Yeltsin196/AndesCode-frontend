import type { ReactNode } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

interface DashboardShellProps {
  section: string;
  onNavigate: (id: string) => void;
  termOpen: boolean;
  onToggleTerm: () => void;
  children?: ReactNode;
}

export default function DashboardShell({ section, onNavigate, termOpen, onToggleTerm, children }: DashboardShellProps) {
  return (
    <div className="h-screen flex flex-col">
      <Header termOpen={termOpen} onToggleTerm={onToggleTerm} />
      <div className="flex-1 flex min-h-0 max-[760px]:flex-col">
        <Sidebar active={section} onSelect={onNavigate} />
        <main className="flex-1 overflow-y-auto px-10 pt-8 pb-16 max-[760px]:px-[18px] max-[760px]:pt-[22px] max-[760px]:pb-12">
          <div key={section} className="animate-fade-slide">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
