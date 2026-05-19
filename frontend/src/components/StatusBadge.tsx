import { PublicationStatus } from '../types/publication';

interface StatusBadgeProps {
  status: PublicationStatus;
}

const labelMap: Record<PublicationStatus, string> = {
  activo: 'Activo',
  inactivo: 'Inactivo',
};

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const modifier = status === 'activo' ? 'badge--active' : 'badge--inactive';
  return <span className={`badge ${modifier}`}>{labelMap[status]}</span>;
};
