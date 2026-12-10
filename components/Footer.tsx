import { FC } from 'react';
import { Icon } from './icons';

const Footer: FC = () => {
  return (
    <footer className="mt-16 border-t bg-card">
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-4 py-8 text-center text-muted-foreground sm:flex-row sm:justify-between sm:px-6 sm:text-left lg:px-8">
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
          <Icon name="Shield" className="size-5" />
        </span>
        <div>
          <p className="text-sm">© {new Date().getFullYear()} Privacy Picks by GlitchGarrison. All rights reserved.</p>
          <p className="mt-0.5 text-sm">Your guide to a more private digital life.</p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
      <a href="https://github.com/GregHabiskis/privacypicks" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full border border-border px-3.5 py-1.5 text-sm font-semibold transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60">
      GitHub
      </a>
      <a href="https://www.reddit.com/u/GlitchGarrison/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full border border-border px-3.5 py-1.5 text-sm font-semibold transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60">
      Reddit
      </a>
      </div>
    </div>
    </footer>
  );
};

export default Footer;
