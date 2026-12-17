import type { ReactNode } from 'react';
import { SiteLayout, siteMetadata, siteViewport } from '@/components/layout/SiteLayout';

export const metadata = siteMetadata;
export const viewport = siteViewport;

/** Root layout for the Spanish site at "/es/". */
export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout lang="es">{children}</SiteLayout>;
}
