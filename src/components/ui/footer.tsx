import { ArrowUp } from 'lucide-react';

import { about } from '@/lib/portfolio';

export function Footer() {
  return (
    <footer className="wrap">
      <p>
        © {new Date().getFullYear()} {about.name}
      </p>
      <a href="#top">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  );
}
