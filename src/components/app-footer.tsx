
import Link from 'next/link';
import Image from 'next/image';

export function AppFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-primary"
            >
              <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 1 0 0-8c-2 0-4 1.33-6 4Z" />
            </svg>
            <span className="font-semibold">SocialSpark</span>
          </div>
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} SocialSpark. All rights reserved.{' '}
            <a
              href="https://dare4.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              Dare4.0
            </a>
          </p>
          <nav>
            <a
              href="https://dare4.masterpeace.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="https://dare4.masterpeace.org/wp-content/uploads/sites/19/2024/03/dare4-logos.png"
                alt="Dare4 Logos"
                width={150}
                height={50}
                className="object-contain"
              />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
