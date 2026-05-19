import { Publication } from '../../types/publication';
import { StatusBadge } from '../../components/StatusBadge';
import { formatDate } from '../../utils/formatDate';

interface PublicationsTableProps {
  publications: Publication[];
  onView: (publication: Publication) => void;
  onEdit: (publication: Publication) => void;
  onDelete: (publication: Publication) => void;
}

export const PublicationsTable = ({
  publications,
  onView,
  onEdit,
  onDelete,
}: PublicationsTableProps) => {
  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Fecha</th>
            <th>Estado</th>
            <th className="data-table__actions-header">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {publications.map((publication) => (
            <tr key={publication._id}>
              <td>{publication.title}</td>
              <td>{publication.author}</td>
              <td>{formatDate(publication.createdAt)}</td>
              <td>
                <StatusBadge status={publication.status} />
              </td>
              <td className="data-table__actions">
                <button
                  type="button"
                  className="btn btn--link"
                  onClick={() => onView(publication)}
                >
                  Ver
                </button>
                <button
                  type="button"
                  className="btn btn--link"
                  onClick={() => onEdit(publication)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="btn btn--link btn--link-danger"
                  onClick={() => onDelete(publication)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
