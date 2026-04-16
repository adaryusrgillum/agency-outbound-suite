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
  return businessesData.map((b: any) => ({
    slug: b.slug,
  }));
}
