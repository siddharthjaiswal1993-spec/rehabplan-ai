import type { CaseStatus } from '@/types';
import { cn } from '@/lib/utils';

const statusConfig: Record<CaseStatus, { label: string; className: string }> = {
  'Intake sent': { label: 'Intake Sent', className: 'bg-blue-50 text-blue-700 border-blue-200' },
  'Intake completed': { label: 'Intake Completed', className: 'bg-teal-50 text-teal-700 border-teal-200' },
  'Draft generated': { label: 'Draft Generated', className: 'bg-purple-50 text-purple-700 border-purple-200' },
  'Awaiting review': { label: 'Awaiting Review', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  'Signed': { label: 'Signed', className: 'bg-green-50 text-green-700 border-green-200' },
  'Red flag review': { label: 'Red Flag', className: 'bg-red-50 text-red-700 border-red-200' },
};

export function StatusBadge({ status }: { status: CaseStatus }) {
  const config = statusConfig[status];
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border', config.className)}>
      {config.label}
    </span>
  );
}
