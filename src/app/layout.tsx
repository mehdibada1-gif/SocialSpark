
import './globals.css';
import { cn } from '@/lib/utils';
import { AuthProvider } from '@/hooks/use-auth';
import { Toaster } from '@/components/ui/toaster';

export const metadata = {
  title: 'SocialSpark',
  description: 'Ignite Your Social Venture',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'min-h-screen bg-neutral-900 font-body antialiased flex flex-col'
        )}
        suppressHydrationWarning
      >
        <div className="relative w-full max-w-[400px] h-[800px] bg-background shadow-2xl ring-1 ring-white/10 rounded-[40px] overflow-hidden border-[8px] border-black mx-auto my-auto">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-black rounded-b-xl z-10"></div>
          <div className="h-full overflow-y-auto no-scrollbar">
            <AuthProvider>
                {children}
              <Toaster />
            </AuthProvider>
          </div>
        </div>
      </body>
    </html>
  );
}
