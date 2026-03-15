import { useApp } from '../context/AppContext';
import { CheckCircle } from 'lucide-react';

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className="toast">
      <CheckCircle size={16} className="text-accent flex-shrink-0" />
      <span>{toast}</span>
    </div>
  );
}
