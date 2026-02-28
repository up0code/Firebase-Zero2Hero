import Link from 'next/link';
import { Flame, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-muted py-12 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <Flame className="w-6 h-6 text-secondary fill-secondary" />
              <span>Zero2Hero</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Master Google's Backend-as-a-Service platform. Build scalable apps without managing servers.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/services" className="hover:text-primary">All Services</Link></li>
              <li><Link href="/roadmap" className="hover:text-primary">Learning Roadmap</Link></li>
              <li><Link href="/ai-helper" className="hover:text-primary">AI Assistant</Link></li>
              <li><Link href="/quiz" className="hover:text-primary">Knowledge Quiz</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="https://firebase.google.com/docs" target="_blank" className="hover:text-primary">Documentation</a></li>
              <li><a href="https://firebase.google.com/codelabs" target="_blank" className="hover:text-primary">Codelabs</a></li>
              <li><a href="https://www.youtube.com/user/Firebase" target="_blank" className="hover:text-primary">YouTube</a></li>
              <li><a href="https://firebase.google.com/support" target="_blank" className="hover:text-primary">Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-primary">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1">
            Built with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for the Firebase Community
          </p>
          <p className="mt-2">
            © 2024 Firebase:Zero2Hero. Not affiliated with Google LLC. Firebase and related marks are trademarks of Google LLC.
          </p>
        </div>
      </div>
    </footer>
  );
}