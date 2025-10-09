import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Features - XynoosHost',
  description: 'Discover powerful features for modern web hosting with XynoosHost',
};

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}