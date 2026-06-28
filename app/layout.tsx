import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VehicleDocsNG — Vehicle Documentation & Driver Services',
  description:
    "Fast and reliable vehicle documentation and driver services in Nigeria. Registration, change of ownership, driver's license, renewals, and more.",
  keywords: ['vehicle registration', 'driver license Nigeria', 'vehicle documentation', 'tokunbo registration'],
  openGraph: {
    title: 'VehicleDocsNG — Vehicle Documentation Made Simple',
    description: 'Fast and reliable vehicle documentation and driver services in Nigeria.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white antialiased">{children}</body>
    </html>
  );
}
