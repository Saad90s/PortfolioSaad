import './globals.css';
import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins'
});

export const metadata: Metadata = {
  title: 'Saad Larabi - Développeur Full Stack',
  description: 'Portfolio de Saad Larabi, développeur full stack passionné par le web et les technologies modernes. Spécialisé en React, Next.js, Laravel et Node.js.',
  keywords: 'développeur full stack, React, Next.js, Laravel, Node.js, portfolio, Saad Larabi',
  authors: [{ name: 'Saad Larabi' }],
  openGraph: {
    title: 'Saad Larabi - Développeur Full Stack',
    description: 'Portfolio professionnel de Saad Larabi',
    type: 'website',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
