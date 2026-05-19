import { useCallback, useEffect, useMemo, useState } from 'react';
import { extractErrorMessage } from '../../api/httpClient';
import { publicationsApi } from '../../api/publicationsApi';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { EmptyState } from '../../components/EmptyState';
import { Publication, PublicationPayload, PublicationStatus } from '../../types/publication';
import { PublicationDetail } from './PublicationDetail';
import { PublicationForm } from './PublicationForm';
import { PublicationsTable } from './PublicationsTable';

type ViewMode = 'list' | 'create' | 'edit' | 'detail';

type FiltroEstado = 'todos' | PublicationStatus;

export const PublicationsPage = () => {
  const [postsList, setPostsList] = useState<Publication[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [listError, setListError] = useState<string | null>(null);

  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);

  const [formSubmitting, setFormSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Publication | null>(null);
  const [deleting, setDeleting] = useState<boolean>(false);

  const [currentFiltro, setCurrentFiltro] = useState<FiltroEstado>('todos');

  const cargarPublicaciones = useCallback(async () => {
    setLoading(true);
    setListError(null);
    try {
      const data = await publicationsApi.list();
      setPostsList(data);
    } catch (error) {
      setListError(extractErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarPublicaciones();
  }, [cargarPublicaciones]);

  const filteredPublications = useMemo(() => {
    if (currentFiltro === 'todos') {
      return postsList;
    }
    return postsList.filter((item) => item.status === currentFiltro);
  }, [postsList, currentFiltro]);

  const handleNueva = () => {
    setSelectedPublication(null);
    setFormError(null);
    setViewMode('create');
  };

  const handleEditar = (publication: Publication) => {
    setSelectedPublication(publication);
    setFormError(null);
    setViewMode('edit');
  };

  const handleVerDetalle = (publication: Publication) => {
    setSelectedPublication(publication);
    setViewMode('detail');
  };

  const handleCancelarFormulario = () => {
    setSelectedPublication(null);
    setFormError(null);
    setViewMode('list');
  };

  const handleSubmit = async (payload: PublicationPayload) => {
    setFormSubmitting(true);
    setFormError(null);
    try {
      if (viewMode === 'edit' && selectedPublication) {
        await publicationsApi.update(selectedPublication._id, payload);
      } else {
        await publicationsApi.create(payload);
      }
      await cargarPublicaciones();
      setSelectedPublication(null);
      setViewMode('list');
    } catch (error) {
      setFormError(extractErrorMessage(error));
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleSolicitarEliminacion = (publication: Publication) => {
    setDeleteTarget(publication);
  };

  const handleConfirmarEliminacion = async () => {
    if (!deleteTarget) {
      return;
    }
    setDeleting(true);
    try {
      await publicationsApi.remove(deleteTarget._id);
      setDeleteTarget(null);
      if (selectedPublication?._id === deleteTarget._id) {
        setSelectedPublication(null);
        setViewMode('list');
      }
      await cargarPublicaciones();
    } catch (error) {
      setListError(extractErrorMessage(error));
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const renderListContent = () => {
    if (loading) {
      return <div className="status-message">Cargando publicaciones…</div>;
    }

    if (listError) {
      return (
        <div className="status-message status-message--error">
          <p>{listError}</p>
          <button type="button" className="btn btn--ghost" onClick={cargarPublicaciones}>
            Reintentar
          </button>
        </div>
      );
    }

    if (filteredPublications.length === 0) {
      return (
        <EmptyState
          title="No hay publicaciones registradas"
          message="Comienza creando una nueva publicación."
        />
      );
    }

    return (
      <PublicationsTable
        publications={filteredPublications}
        onView={handleVerDetalle}
        onEdit={handleEditar}
        onDelete={handleSolicitarEliminacion}
      />
    );
  };

  return (
    <main className="page">
      <section className="page__toolbar">
        <div className="filters">
          <label className="filters__label" htmlFor="estado-filtro">
            Estado
          </label>
          <select
            id="estado-filtro"
            className="form__input filters__select"
            value={currentFiltro}
            onChange={(event) => setCurrentFiltro(event.target.value as FiltroEstado)}
          >
            <option value="todos">Todos</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </div>
        <button type="button" className="btn btn--primary" onClick={handleNueva}>
          Nueva publicación
        </button>
      </section>

      {viewMode === 'list' ? renderListContent() : null}

      {viewMode === 'create' || viewMode === 'edit' ? (
        <section className="form-panel">
          <header className="form-panel__header">
            <h2 className="form-panel__title">
              {viewMode === 'edit' ? 'Editar publicación' : 'Nueva publicación'}
            </h2>
          </header>
          <PublicationForm
            initialValue={viewMode === 'edit' ? selectedPublication : null}
            submitting={formSubmitting}
            serverError={formError}
            onSubmit={handleSubmit}
            onCancel={handleCancelarFormulario}
          />
        </section>
      ) : null}

      {viewMode === 'detail' && selectedPublication ? (
        <PublicationDetail
          publication={selectedPublication}
          onClose={() => {
            setSelectedPublication(null);
            setViewMode('list');
          }}
          onEdit={() => handleEditar(selectedPublication)}
        />
      ) : null}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Eliminar publicación"
        message={
          deleteTarget
            ? `Se eliminará la publicación "${deleteTarget.title}". Esta acción no se puede deshacer.`
            : ''
        }
        confirmLabel="Eliminar"
        cancelLabel="Cancelar"
        loading={deleting}
        onConfirm={handleConfirmarEliminacion}
        onCancel={() => setDeleteTarget(null)}
      />
    </main>
  );
};
