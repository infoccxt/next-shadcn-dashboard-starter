import React from 'react';
import { OverviewShell } from './_components/overview-shell';

export default function OverViewLayout({
  sales,
  pie_stats,
  bar_stats,
  area_stats
}: {
  sales: React.ReactNode;
  pie_stats: React.ReactNode;
  bar_stats: React.ReactNode;
  area_stats: React.ReactNode;
}) {
  return (
    <OverviewShell
      sales={sales}
      pieStats={pie_stats}
      barStats={bar_stats}
      areaStats={area_stats}
    />
  );
}
