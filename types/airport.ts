export interface Airport {
  airport_id: string;
  iata_code: string;
  icao_code: string;
  airport_name: string;
  city_iata_code: string;
  country_name: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface AirportStore {
  airports: Airport[];
  filteredAirports: Airport[];
  selectedAirport: Airport | null;
  loading: boolean;
  error: string | null;
  searchParam: string;
  fetchAirports: () => Promise<void>;
  fetchAirportsById: (id: string) => Promise<void>;
  setSearchParam: (param: string) => void;
}