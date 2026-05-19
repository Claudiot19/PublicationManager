import { httpClient } from './httpClient';
import { Publication, PublicationPayload } from '../types/publication';

const resource = '/publications';

export const publicationsApi = {
  list: async (): Promise<Publication[]> => {
    const response = await httpClient.get<Publication[]>(resource);
    return response.data;
  },

  getById: async (id: string): Promise<Publication> => {
    const response = await httpClient.get<Publication>(`${resource}/${id}`);
    return response.data;
  },

  create: async (payload: PublicationPayload): Promise<Publication> => {
    const response = await httpClient.post<Publication>(resource, payload);
    return response.data;
  },

  update: async (id: string, payload: Partial<PublicationPayload>): Promise<Publication> => {
    const response = await httpClient.patch<Publication>(`${resource}/${id}`, payload);
    return response.data;
  },

  remove: async (id: string): Promise<void> => {
    await httpClient.delete(`${resource}/${id}`);
  },
};
