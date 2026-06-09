import { type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconColor?: string;
  alert?: boolean;
}

export function MetricCard({ title, value, subtitle, icon: Icon, iconColor = 'text-teal-600', alert }: MetricCardProps) {
  return (
    <div className={cn('bg-white rounded-xl border p-5 shadow-sm', alert && 'border-red-200 bg-red-50')}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 font-medium">{title}</p>
          <p className={cn('text-2xl font-bold mt-1', alert ? 'text-red-700' : 'text-slate-800')}>{value}</p>
          {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
        </div>
        <div className={cn('p-2.5 rounded-lg', alert ? 'bg-red-100' : 'bg-teal-50')}>
          <Icon className={cn('w-5 h-5', alert ? 'text-red-600' : iconColor)} />
        </div>
      </div>
    </div>
  );
}
