import axios from "axios";
import type { AxiosInstance } from "axios";
import type { Character, DisneyApiResponse } from "../types";

const API_BASE_URL = "https://api.disneyapi.dev/characters";

class DisneyApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
    });
  }

  /**
   * Fetch all characters with optional pagination
   */
  async getCharacters(page: number = 1): Promise<DisneyApiResponse> {
    try {
      // Try fetching from API
      const response = await this.client.get<DisneyApiResponse>("", {
        params: {
          page,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching characters from API:", error);
      // Return mock data with enhanced character illustrations
      return {
        data: [
          {
            _id: "1",
            name: "Mickey Mouse",
            imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 360'%3E%3Cdefs%3E%3ClinearGradient id='mickeySkin' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23000;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23222;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='300' height='360' fill='%23FFE'/%3E%3C!-- Body --%3E%3Cellipse cx='150' cy='220' rx='50' ry='70' fill='url(%23mickeySkin)'/%3E%3C!-- Buttons --%3E%3Ccircle cx='140' cy='200' r='8' fill='%23FFD700'/%3E%3Ccircle cx='160' cy='200' r='8' fill='%23FFD700'/%3E%3C!-- Shorts --%3E%3Crect x='110' y='280' width='80' height='30' fill='%23FF0000' rx='5'/%3E%3C!-- Shoes --%3E%3Cellipse cx='120' cy='330' rx='20' ry='15' fill='%23000'/%3E%3Cellipse cx='180' cy='330' rx='20' ry='15' fill='%23000'/%3E%3C!-- Head --%3E%3Ccircle cx='150' cy='120' r='60' fill='url(%23mickeySkin)'/%3E%3C!-- Left Ear --%3E%3Ccircle cx='100' cy='60' r='35' fill='url(%23mickeySkin)'/%3E%3Ccircle cx='100' cy='60' r='20' fill='%23FFB'/%3E%3C!-- Right Ear --%3E%3Ccircle cx='200' cy='60' r='35' fill='url(%23mickeySkin)'/%3E%3Ccircle cx='200' cy='60' r='20' fill='%23FFB'/%3E%3C!-- Face --%3E%3Cellipse cx='130' cy='110' rx='20' ry='28' fill='%23FFB'/%3E%3Cellipse cx='170' cy='110' rx='20' ry='28' fill='%23FFB'/%3E%3C!-- Eyes --%3E%3Cellipse cx='130' cy='100' rx='12' ry='16' fill='%23000'/%3E%3Cellipse cx='170' cy='100' rx='12' ry='16' fill='%23000'/%3E%3Ccircle cx='132' cy='96' r='5' fill='%23FFF'/%3E%3Ccircle cx='172' cy='96' r='5' fill='%23FFF'/%3E%3C!-- Nose --%3E%3Ccircle cx='150' cy='130' r='10' fill='%23000'/%3E%3C!-- Mouth --%3E%3Cpath d='M 150 140 Q 135 160 125 155' stroke='%23000' stroke-width='3' fill='none' stroke-linecap='round'/%3E%3Cpath d='M 150 140 Q 165 160 175 155' stroke='%23000' stroke-width='3' fill='none' stroke-linecap='round'/%3E%3C/svg%3E",
            films: ["Fantasia", "The Sorcerer's Apprentice"],
            allies: ["Minnie Mouse", "Donald Duck"],
            enemies: ["Pete"],
          },
          {
            _id: "2",
            name: "Cinderella",
            imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 360'%3E%3Cdefs%3E%3ClinearGradient id='cinderellaBg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23E6E6FA;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23D0D0FF;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='300' height='360' fill='url(%23cinderellaBg)'/%3E%3C!-- Dress (Ball Gown) --%3E%3Cpath d='M 120 160 L 80 360 L 220 360 L 180 160 Z' fill='%234169E1' opacity='0.95'/%3E%3Cpath d='M 120 160 L 130 280 L 170 280 L 180 160 Z' fill='%235B7FFF'/%3E%3C!-- Waist Ribbon --%3E%3Crect x='100' y='155' width='100' height='12' fill='%23FFD700'/%3E%3C!-- Head --%3E%3Ccircle cx='150' cy='110' r='45' fill='%23F5DEB3'/%3E%3C!-- Tiara --%3E%3Cpath d='M 110 70 L 120 50 L 150 55 L 180 50 L 190 70 Z' fill='%23FFD700'/%3E%3Ccircle cx='150' cy='50' r='6' fill='%238B4513'/%3E%3C!-- Hair --%3E%3Cpath d='M 110 100 Q 105 130 120 145' stroke='%23FFB366' stroke-width='12' fill='none'/%3E%3Cpath d='M 190 100 Q 195 130 180 145' stroke='%23FFB366' stroke-width='12' fill='none'/%3E%3C!-- Face --%3E%3Cellipse cx='150' cy='110' rx='32' ry='38' fill='%23FDBCB4'/%3E%3C!-- Eyes --%3E%3Ccircle cx='135' cy='100' r='5' fill='%23000'/%3E%3Ccircle cx='165' cy='100' r='5' fill='%23000'/%3E%3Ccircle cx='136' cy='98' r='2' fill='%23FFF'/%3E%3Ccircle cx='166' cy='98' r='2' fill='%23FFF'/%3E%3C!-- Smile --%3E%3Cpath d='M 140 130 Q 150 140 160 130' stroke='%23FF69B4' stroke-width='2' fill='none'/%3E%3C!-- Glass Slipper (accessory) --%3E%3Cellipse cx='85' cy='310' rx='15' ry='20' fill='%2387CEEB' opacity='0.7'/%3E%3C/svg%3E",
            films: ["Cinderella"],
            allies: ["Prince Charming"],
            enemies: ["Lady Tremaine"],
          },
          {
            _id: "3",
            name: "Snow White",
            imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 360'%3E%3Crect width='300' height='360' fill='%23FFE4E1'/%3E%3C!-- Yellow Dress --%3E%3Cpath d='M 120 170 L 70 360 L 230 360 L 180 170 Z' fill='%23FFD700'/%3E%3C!-- Blue Dress Top --%3E%3Cpath d='M 130 140 Q 150 130 170 140 L 170 180 L 130 180 Z' fill='%23000080'/%3E%3Crect x='110' y='170' width='80' height='15' fill='%23FFD700'/%3E%3C!-- Puffed Sleeves --%3E%3Cpath d='M 120 150 Q 110 160 120 180' stroke='%23FFE4E1' stroke-width='14' fill='none'/%3E%3Cpath d='M 180 150 Q 190 160 180 180' stroke='%23FFE4E1' stroke-width='14' fill='none'/%3E%3C!-- Head --%3E%3Ccircle cx='150' cy='90' r='40' fill='%23FDBCB4'/%3E%3C!-- Hair (Black) --%3E%3Cpath d='M 115 65 Q 150 30 185 65' fill='%23000'/%3E%3Cpath d='M 120 75 Q 150 50 180 75' fill='%23000'/%3E%3C!-- Yellow Bow in Hair --%3E%3Crect x='140' y='55' width='20' height='12' fill='%23FFD700' rx='3'/%3E%3C!-- Face --%3E%3Ccircle cx='135' cy='90' r='12' fill='%23FDBCB4'/%3E%3Ccircle cx='165' cy='90' r='12' fill='%23FDBCB4'/%3E%3C!-- Eyes --%3E%3Ccircle cx='135' cy='85' r='5' fill='%23000'/%3E%3Ccircle cx='165' cy='85' r='5' fill='%23000'/%3E%3Ccircle cx='136' cy='83' r='2' fill='%23FFF'/%3E%3Ccircle cx='166' cy='83' r='2' fill='%23FFF'/%3E%3C!-- Mouth (Red) --%3E%3Cellipse cx='150' cy='110' rx='10' ry='8' fill='%23DC143C'/%3E%3C!-- Cheeks --%3E%3Ccircle cx='120' cy='105' r='6' fill='%23FFB6C1' opacity='0.6'/%3E%3Ccircle cx='180' cy='105' r='6' fill='%23FFB6C1' opacity='0.6'/%3E%3C/svg%3E",
            films: ["Snow White and the Seven Dwarfs"],
            allies: ["The Seven Dwarfs", "Prince Charming"],
            enemies: ["Evil Queen"],
          },
          {
            _id: "4",
            name: "Ariel",
            imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 360'%3E%3Cdefs%3E%3ClinearGradient id='arielSea' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%2320B2AA;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%231E90FF;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='300' height='360' fill='url(%23arielSea)'/%3E%3C!-- Tail Fin --%3E%3Cpath d='M 130 200 Q 90 220 80 320 Q 150 340 220 320 Q 210 220 170 200' fill='%23FF1493'/%3E%3Cpath d='M 100 280 Q 110 300 100 320' stroke='%23FF69B4' stroke-width='3' fill='none'/%3E%3Cpath d='M 140 290 Q 145 310 140 330' stroke='%23FF69B4' stroke-width='3' fill='none'/%3E%3Cpath d='M 180 290 Q 185 310 180 330' stroke='%23FF69B4' stroke-width='3' fill='none'/%3E%3Cpath d='M 200 280 Q 190 300 200 320' stroke='%23FF69B4' stroke-width='3' fill='none'/%3E%3C!-- Shell Bikini --%3E%3Cellipse cx='130' cy='150' rx='16' ry='22' fill='%23FFD700'/%3E%3Cellipse cx='170' cy='150' rx='16' ry='22' fill='%23FFD700'/%3E%3C!-- Head --%3E%3Ccircle cx='150' cy='80' r='42' fill='%23F5DEB3'/%3E%3C!-- Red Hair --%3E%3Cpath d='M 110 50 Q 150 10 190 50 Q 195 75 190 100' fill='%23FF4500'/%3E%3Cpath d='M 120 45 Q 150 25 180 45' fill='%23FF6347'/%3E%3C!-- Face --%3E%3Ccircle cx='135' cy='80' r='14' fill='%23F5DEB3'/%3E%3Ccircle cx='165' cy='80' r='14' fill='%23F5DEB3'/%3E%3C!-- Eyes --%3E%3Ccircle cx='135' cy='75' r='6' fill='%23000'/%3E%3Ccircle cx='165' cy='75' r='6' fill='%23000'/%3E%3Ccircle cx='136' cy='73' r='2' fill='%23FFF'/%3E%3Ccircle cx='166' cy='73' r='2' fill='%23FFF'/%3E%3C!-- Smile --%3E%3Cpath d='M 145 95 Q 150 105 155 95' stroke='%23FF69B4' stroke-width='2' fill='none'/%3E%3C/svg%3E",
            films: ["The Little Mermaid"],
            allies: ["Prince Eric", "Flounder", "Sebastian"],
            enemies: ["Ursula"],
          },
          {
            _id: "5",
            name: "Belle",
            imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 360'%3E%3Crect width='300' height='360' fill='%238B4513'/%3E%3C!-- Ball Gown (Golden Yellow) --%3E%3Cpath d='M 120 170 L 60 360 L 240 360 L 180 170 Z' fill='%23FFD700'/%3E%3Cpath d='M 130 160 Q 150 140 170 160 L 170 200 L 130 200 Z' fill='%23FFA500'/%3E%3C!-- Waist Ribbon --%3E%3Crect x='110' y='165' width='80' height='10' fill='%238B0000'/%3E%3C!-- Head --%3E%3Ccircle cx='150' cy='100' r='42' fill='%23F5DEB3'/%3E%3C!-- Brown Hair --%3E%3Cpath d='M 115 70 Q 150 35 185 70 Q 188 90 185 110' fill='%23654321'/%3E%3Cpath d='M 120 65 Q 150 45 180 65' fill='%23704214'/%3E%3C!-- Hair Bun --%3E%3Ccircle cx='170' cy='85' r='18' fill='%23654321'/%3E%3C!-- Face --%3E%3Ccircle cx='135' cy='100' r='14' fill='%23F5DEB3'/%3E%3Ccircle cx='165' cy='100' r='14' fill='%23F5DEB3'/%3E%3C!-- Eyes (Brown) --%3E%3Ccircle cx='135' cy='95' r='6' fill='%23654321'/%3E%3Ccircle cx='165' cy='95' r='6' fill='%23654321'/%3E%3Ccircle cx='136' cy='93' r='2' fill='%23FFF'/%3E%3Ccircle cx='166' cy='93' r='2' fill='%23FFF'/%3E%3C!-- Smile --%3E%3Cpath d='M 145 115 Q 150 125 155 115' stroke='%23FF1493' stroke-width='2' fill='none'/%3E%3C!-- Iconic Red Rose --%3E%3Ccircle cx='250' cy='180' r='12' fill='%23DC143C'/%3E%3Ccircle cx='240' cy='170' r='8' fill='%23FF4500'/%3E%3Ccircle cx='260' cy='170' r='8' fill='%23FF4500'/%3E%3Cline x1='260' y1='185' x2='270' y2='220' stroke='%23228B22' stroke-width='2'/%3E%3C/svg%3E",
            films: ["Beauty and the Beast"],
            allies: ["Beast", "Gaston"],
            enemies: [],
          },
          {
            _id: "6",
            name: "Jasmine",
            imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 360'%3E%3Cdefs%3E%3ClinearGradient id='jasmineBg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%230089DA;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23005FA3;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='300' height='360' fill='url(%23jasmineBg)'/%3E%3C!-- Golden Pants --%3E%3Crect x='125' y='170' width='20' height='120' fill='%23FFD700'/%3E%3Crect x='155' y='170' width='20' height='120' fill='%23FFD700'/%3E%3C!-- Belly Dancer Top --%3E%3Cpath d='M 120 140 L 180 140 L 175 180 L 125 180 Z' fill='%23FFD700'/%3E%3Ccircle cx='135' cy='160' r='6' fill='%23FF1493'/%3E%3Ccircle cx='165' cy='160' r='6' fill='%23FF1493'/%3E%3C!-- Head --%3E%3Ccircle cx='150' cy='90' r='42' fill='%23E8B0A0'/%3E%3C!-- Black Hair --%3E%3Cpath d='M 115 55 Q 150 20 185 55 Q 190 80 185 105' fill='%23000'/%3E%3Cpath d='M 120 50 Q 150 30 180 50' fill='%23000'/%3E%3C!-- Hair Bun --%3E%3Ccircle cx='180' cy='75' r='16' fill='%23000'/%3E%3C!-- Tiara/Headpiece --%3E%3Crect x='110' y='45' width='80' height='8' fill='%23FFD700' rx='2'/%3E%3Ccircle cx='130' cy='42' r='4' fill='%238B0000'/%3E%3Ccircle cx='150' cy='40' r='5' fill='%238B0000'/%3E%3Ccircle cx='170' cy='42' r='4' fill='%238B0000'/%3E%3C!-- Face --%3E%3Ccircle cx='135' cy='90' r='14' fill='%23E8B0A0'/%3E%3Ccircle cx='165' cy='90' r='14' fill='%23E8B0A0'/%3E%3C!-- Eyes --%3E%3Ccircle cx='135' cy='85' r='6' fill='%23000'/%3E%3Ccircle cx='165' cy='85' r='6' fill='%23000'/%3E%3Ccircle cx='136' cy='83' r='2' fill='%23FFF'/%3E%3Ccircle cx='166' cy='83' r='2' fill='%23FFF'/%3E%3C!-- Smile --%3E%3Cpath d='M 145 105 Q 150 115 155 105' stroke='%23FF69B4' stroke-width='2' fill='none'/%3E%3C/svg%3E",
            films: ["Aladdin"],
            allies: ["Aladdin", "Genie"],
            enemies: ["Jafar"],
          },
        ],
        info: {
          count: 6,
          totalPages: 1,
        },
      };
    }
  }

  /**
   * Fetch a single character by ID
   */
  async getCharacterById(id: string): Promise<Character> {
    try {
      const response = await this.client.get<Character>(`/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching character ${id}:`, error);
      throw error;
    }
  }

  /**
   * Search characters by name
   */
  async searchCharacters(query: string): Promise<Character[]> {
    try {
      const response = await this.client.get<DisneyApiResponse>("", {
        params: {
          pageSize: 50,
        },
      });

      const allCharacters = response.data.data;
      return allCharacters.filter((char) =>
        char.name.toLowerCase().includes(query.toLowerCase())
      );
    } catch (error) {
      console.error("Error searching characters:", error);
      throw error;
    }
  }
}

export const disneyApi = new DisneyApiService();
