import type { ReactNode } from 'react';
import { ActionTypeFrame } from './ActionTypeFrame';

export default async function ActionTypeLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ActionTypeFrame id={id}>{children}</ActionTypeFrame>;
}
