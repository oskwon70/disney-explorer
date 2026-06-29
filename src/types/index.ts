export interface Character {
  _id: string;
  name: string;
  imageUrl?: string;
  films?: string[];
  allies?: string[];
  enemies?: string[];
  [key: string]: unknown;
}

export interface DisneyApiResponse {
  data: Character[];
  info: {
    count: number;
    totalPages: number;
    nextPage?: string;
    previousPage?: string;
  };
}

export interface ClassicFilm {
  title: string;
  year: number;
  description: string;
}

