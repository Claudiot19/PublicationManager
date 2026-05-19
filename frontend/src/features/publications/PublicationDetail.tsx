import { Publication } from '../../types/publication';
import { StatusBadge } from '../../components/StatusBadge';
import { formatDate } from '../../utils/formatDate';

interface PublicationDetailProps {
  publication: Publication;
  onClose: () => void;
  onEdit: () => void;
}

export const PublicationDetail = ({
  publication,
  onClose,
  onEdit,
}: PublicationDetailProps) => {
  return (
    <section className="detail-panel" aria-labelledby="detail-title">
      <header className="detail-panel__header">
        <h2 id="detail-title" className="detail-panel__title">
          Detalle de publicación
        </h2>
        <button type="button" className="btn btn--ghost" onClick={onClose}>
          Cerrar
        </button>
      </header>

      <dl className="detail-list">
        <div className="detail-list__row">
          <dt>Título</dt>
          <dd>{publication.title}</dd>
        </div>
        <div className="detail-list__row">
          <dt>Autor</dt>
          <dd>{publication.author}</dd>
        </div>
        <div className="detail-list__row">
          <dt>Estado</dt>
          <dd>
            <StatusBadge status={publication.status} />
          </dd>
        </div>
        <div className="detail-list__row">
          <dt>Fecha de creación</dt>
          <dd>{formatDate(publication.createdAt)}</dd>
        </div>
        <div className="detail-list__row">
          <dt>Última actualización</dt>
          <dd>{formatDate(publication.updatedAt)}</dd>
        </div>
        <div className="detail-list__row detail-list__row--full">
          <dt>Descripción</dt>
          <dd className="detail-list__description">{publication.description}</dd>
        </div>
      </dl>

      <div className="detail-panel__actions">
        <button type="button" className="btn btn--primary" onClick={onEdit}>
          Editar
        </button>
      </div>
    </section>
  );
};
