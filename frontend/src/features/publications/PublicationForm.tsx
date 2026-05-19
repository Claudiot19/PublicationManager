import { FormEvent, useEffect, useState } from 'react';
import { Publication, PublicationPayload, PublicationStatus } from '../../types/publication';

interface PublicationFormProps {
  initialValue?: Publication | null;
  submitting: boolean;
  serverError?: string | null;
  onSubmit: (payload: PublicationPayload) => void;
  onCancel: () => void;
}

type FormErrors = Partial<Record<keyof PublicationPayload, string>>;

const emptyForm: PublicationPayload = {
  title: '',
  description: '',
  author: '',
  status: 'activo',
};

const validate = (values: PublicationPayload): FormErrors => {
  const errors: FormErrors = {};

  if (values.title.trim().length < 3) {
    errors.title = 'El título debe tener al menos 3 caracteres';
  }
  if (values.description.trim().length < 10) {
    errors.description = 'La descripción debe tener al menos 10 caracteres';
  }
  if (values.author.trim().length < 3) {
    errors.author = 'El autor debe tener al menos 3 caracteres';
  }
  if (values.status !== 'activo' && values.status !== 'inactivo') {
    errors.status = 'El estado es requerido';
  }

  return errors;
};

export const PublicationForm = ({
  initialValue,
  submitting,
  serverError,
  onSubmit,
  onCancel,
}: PublicationFormProps) => {
  const [formValues, setFormValues] = useState<PublicationPayload>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof PublicationPayload, boolean>>({
    title: false,
    description: false,
    author: false,
    status: false,
  });

  useEffect(() => {
    if (initialValue) {
      setFormValues({
        title: initialValue.title,
        description: initialValue.description,
        author: initialValue.author,
        status: initialValue.status,
      });
    } else {
      setFormValues(emptyForm);
    }
    setErrors({});
    setTouched({ title: false, description: false, author: false, status: false });
  }, [initialValue]);

  const handleChange = (field: keyof PublicationPayload, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value as PublicationStatus }));
  };

  const handleBlur = (field: keyof PublicationPayload) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate({ ...formValues }));
  };

  const handleGuardar = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(formValues);
    setErrors(nextErrors);
    setTouched({ title: true, description: true, author: true, status: true });

    if (Object.keys(nextErrors).length === 0) {
      onSubmit({
        title: formValues.title.trim(),
        description: formValues.description.trim(),
        author: formValues.author.trim(),
        status: formValues.status,
      });
    }
  };

  return (
    <form className="form" onSubmit={handleGuardar} noValidate>
      <div className="form__row">
        <label className="form__label" htmlFor="title">
          Título
        </label>
        <input
          id="title"
          type="text"
          className="form__input"
          value={formValues.title}
          onChange={(event) => handleChange('title', event.target.value)}
          onBlur={() => handleBlur('title')}
          disabled={submitting}
          maxLength={120}
        />
        {touched.title && errors.title ? (
          <span className="form__error">{errors.title}</span>
        ) : null}
      </div>

      <div className="form__row">
        <label className="form__label" htmlFor="description">
          Descripción
        </label>
        <textarea
          id="description"
          className="form__input form__textarea"
          value={formValues.description}
          onChange={(event) => handleChange('description', event.target.value)}
          onBlur={() => handleBlur('description')}
          disabled={submitting}
          rows={4}
          maxLength={1000}
        />
        {touched.description && errors.description ? (
          <span className="form__error">{errors.description}</span>
        ) : null}
      </div>

      <div className="form__row">
        <label className="form__label" htmlFor="author">
          Autor
        </label>
        <input
          id="author"
          type="text"
          className="form__input"
          value={formValues.author}
          onChange={(event) => handleChange('author', event.target.value)}
          onBlur={() => handleBlur('author')}
          disabled={submitting}
          maxLength={80}
        />
        {touched.author && errors.author ? (
          <span className="form__error">{errors.author}</span>
        ) : null}
      </div>

      <div className="form__row">
        <label className="form__label" htmlFor="status">
          Estado
        </label>
        <select
          id="status"
          className="form__input"
          value={formValues.status}
          onChange={(event) => handleChange('status', event.target.value)}
          onBlur={() => handleBlur('status')}
          disabled={submitting}
        >
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
        {touched.status && errors.status ? (
          <span className="form__error">{errors.status}</span>
        ) : null}
      </div>

      {serverError ? <div className="form__server-error">{serverError}</div> : null}

      <div className="form__actions">
        <button
          type="button"
          className="btn btn--ghost"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancelar
        </button>
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
    </form>
  );
};
