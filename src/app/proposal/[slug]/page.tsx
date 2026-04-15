// app/proposal/[slug]/page.tsx
import businessesData from '@/data/businesses.json';
import { notFound } from 'next/navigation';
import ProposalClient from './ProposalClient';

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const business = businessesData.find(b => b.slug === slug);
  
  if (!business) {
    notFound();
  }

  return <ProposalClient business={business} />;
}

export async function generateStaticParams() {
  // Option: to prebuild all pages, uncomment below.
  // We'll limit to empty to let them build dynamically to save time during dev
  return [];
}
