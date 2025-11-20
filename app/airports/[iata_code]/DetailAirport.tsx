/** @format */
'use client';

import { useEffect } from 'react';
import { useAirportsStore } from '@/store/airportsStore';
import { TabsNavigation } from '@/components/TabNavigation';

type Props = {
	iata_code: string;
};

export default function DetailAirport({ iata_code }: Props) {
	const selectedAirport = useAirportsStore((state) => state.selectedAirport);

	useEffect(() => {
		const { fetchAirportsById } = useAirportsStore.getState();
		fetchAirportsById(iata_code);
	}, [iata_code]);

	if (!selectedAirport) return <p className='text-white'>Cargando...</p>;

	const tabs = [
		{ label: 'Información General', value: 'Información General' },
		{ label: 'Ubicación', value: 'Ubicación' },
		{ label: 'Zona horaria', value: 'Zona horaria' },
	];

	const handleTabChange = (value: string) => {
		console.log('Tab seleccionado:', value);
	}

return <TabsNavigation tabs={tabs} onChange={handleTabChange} selectedAirport={selectedAirport} />;
}
