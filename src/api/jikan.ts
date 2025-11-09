import axios, { CancelTokenSource } from 'axios';
import { Anime } from '../types/anime';

let cancelToken: CancelTokenSource;

export const searchAnime = async (query: string): Promise<Anime[]> => {
  if (cancelToken) {
    cancelToken.cancel(); // cancel request sebelumnya
  }
  cancelToken = axios.CancelToken.source();

  const response = await axios.get(`https://api.jikan.moe/v4/anime`, {
    params: { q: query, limit: 10 },
    cancelToken: cancelToken.token,
  });
  return response.data.data;
};
