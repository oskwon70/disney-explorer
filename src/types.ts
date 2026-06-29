/**
 * Character type representing a Disney Classic character
 */
export interface Character {
  _id: string;
  name: string;
  imageUrl?: string;
  films?: string[];
  allies?: string[];
  enemies?: string[];
  [key: string]: unknown;
}

/**
 * Paginated response from Disney API
 */
export interface DisneyApiResponse {
  data: Character[];
  info: {
    count: number;
    totalPages: number;
    nextPage?: string;
    previousPage?: string;
  };
}

/**
 * Classic Film metadata
 */
export interface ClassicFilm {
  title: string;
  year: number;
  description: string;
}
