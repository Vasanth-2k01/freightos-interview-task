import axios from 'axios';
import type { ApiResponse, FilterParams } from '../types';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export const getCharacters = async (params: FilterParams): Promise<ApiResponse> => {
  try {
    const response = await axios.get<ApiResponse>(BASE_URL, {
      params: {
        page: params.page || 1,
        name: params.name || '',
        status: params.status || '',
      },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return {
        info: { count: 0, pages: 0, next: null, prev: null },
        results: [],
      };
    }
    throw error;
  }
};
