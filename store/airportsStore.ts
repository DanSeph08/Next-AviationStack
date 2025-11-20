/** @format */

import { getAirportsAll } from '@/lib/api/airports';
import { AirportStore } from '@/types/airport';
import { create } from 'zustand';

export const useAirportsStore = create<AirportStore>((set, get) => ({
	airports: [],
	filteredAirports: [],
	selectedAirport: null,
	loading: false,
	error: null,
	searchParam: '',

	fetchAirports: async () => {
		set({ loading: true, error: null });
		try {
			const data = await getAirportsAll();
			set({ airports: data, filteredAirports: data, loading: false });
		} catch (error: unknown) {
			const message = 'Error al obtener los aeropuertos';
			set({ error: message, loading: false });
		} finally {
			set({ loading: false });
		}
	},

	setSearchParam: (param: string) => {
		set({ searchParam: param });
		const { airports } = get();

		if (!airports || airports.length === 0) return;

		if (!param.trim()) {
			set({ filteredAirports: airports });
			return;
		}

		const search = param.toLowerCase();

		const filtered = airports.filter(
			(airport) =>
				airport.airport_name.toLowerCase().includes(search) ||
				airport.city_iata_code.toLowerCase().includes(search) ||
				airport.country_name.toLowerCase().includes(search) ||
				airport.iata_code.toLowerCase().includes(search),
		);

		set({ filteredAirports: filtered });
	},

	fetchAirportsById: async (id: string) => {
		set({ loading: true, error: null });
		try {
			// const { airport } = await getAirportById(id);
			const { airports } = get();

			const airport = airports.find((airport) => airport.iata_code === id) || null;
			set({ selectedAirport: airport, loading: false });
		} catch (error: unknown) {
			const message = 'Error al obtener el aeropuerto';
			set({ error: message, loading: false });
		} finally {
			set({ loading: false });
		}
	}
}));
