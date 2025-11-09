export interface Genre {
  mal_id: number;
  name: string;
}

export interface Anime {
  mal_id: number;
  title: string;
  image_url: string;
  synopsis: string;
  score?: number;         
  genres?: Genre[];        
}
