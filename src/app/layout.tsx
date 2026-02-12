import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FixNote',
  description: 'Your Knowledge Base in Telegram',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
