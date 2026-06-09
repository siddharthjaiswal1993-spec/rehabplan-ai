import type { RiskLevel } from '@/types';
import { cn } from '@/lib/utils';

const riskConfig: Record<RiskLevel, { className: string }> = {
  'Low': { className: 'bg-green-50 text-green-700 border-green-200' },
  'Medium': { className: 'bg-amber-50 text-amber-700 border-amber-200' },
  'High': { className: 'bg-red-50 text-red-700 border-red-200' },
};

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border', riskConfig[risk].className)}>
      {risk} Risk
    </span>
  );
}
