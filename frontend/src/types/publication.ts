export type PublicationStatus = 'activo' | 'inactivo';

export interface Publication {
  _id: string;
  title: string;
  description: string;
  author: string;
  status: PublicationStatus;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface PublicationPayload {
  title: string;
  description: string;
  author: string;
  status: PublicationStatus;
}
