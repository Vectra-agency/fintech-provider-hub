import type { ReactNode } from 'react';
import { SiteLayout, siteMetadata, siteViewport } from '@/components/layout/SiteLayout';

export const metadata = siteMetadata;
export const viewport = siteViewport;

/** Root layout for the Chinese (Simplified) site at "/zh/". */
export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout lang="zh">{children}</SiteLayout>;
}
