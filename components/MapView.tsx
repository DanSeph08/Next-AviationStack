/* eslint-disable react-hooks/set-state-in-effect */
/** @format */

'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect, useState } from 'react';


L.Icon.Default.mergeOptions({
	iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
	iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
	shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

type MapViewProps = {
	latitude: number;
	longitude: number;
	zoom?: number;
};

export default function MapView({ latitude, longitude, zoom = 13 }: MapViewProps) {
	const [position, setPosition] = useState<[number, number]>([latitude, longitude]);

	// Esto asegura que el mapa se renderice correctamente solo en el cliente
	const [isClient, setIsClient] = useState(false);
	useEffect(() => setIsClient(true), []);

	if (!isClient) return null;

	return (
		<MapContainer center={position} zoom={zoom} style={{ height: '400px', width: '100%' }}>
			<TileLayer
				attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
				url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
			/>
			<Marker position={position}>
				<Popup>
					Lat: {latitude}, Lng: {longitude}
				</Popup>
			</Marker>
		</MapContainer>
	);
}
