import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/components/ui/Toast';
import { PwaProvider }   from '@/components/PwaProvider';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { NetworkStatus } from '@/components/NetworkStatus';

const inter         = Inter({ subsets:['latin'], variable:'--font-inter',  display:'swap', preload:true });
const jetbrainsMono = JetBrains_Mono({ subsets:['latin'], variable:'--font-mono', display:'swap', preload:false });

export const metadata: Metadata = {
  title:       'Linaz — RWA Trading',
  description: 'Trade any real-world asset. Any size. Instant settlement.',
  manifest:    '/manifest.json',
  appleWebApp: { capable:true, statusBarStyle:'black-translucent', title:'Linaz' },
  icons: { apple:'/icons/apple-touch-icon.png' },
};

export const viewport: Viewport = {
  width:'device-width', initialScale:1, maximumScale:1,
  userScalable:false, themeColor:'#1f2022', viewportFit:'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        <PwaProvider>
          <ToastProvider>
            <ErrorBoundary>
              <NetworkStatus />
              {children}
            </ErrorBoundary>
          </ToastProvider>
        </PwaProvider>
      </body>
    </html>
  );
}
