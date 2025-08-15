import { Landmark } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center gap-4 border-b bg-card p-4 sm:px-6">
      <div className="flex items-center gap-2">
        <div className="bg-primary text-primary-foreground p-2 rounded-lg">
          <Landmark className="h-6 w-6" />
        </div>
        <h1 className="text-xl sm:text-2xl font-headline font-bold text-primary">
          Transaction Tracker
        </h1>
      </div>
    </header>
  );
}
