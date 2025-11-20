/** @format */
'use client';

import { Airport } from '@/types/airport';
import Image from 'next/image';
import { useState } from 'react';
import MapView from './MapView';
import { useRouter } from 'next/navigation';

type Tab = {
	label: string;
	value: string;
};

type Props = {
	tabs: Tab[];
	onChange?: (value: string) => void;
	selectedAirport: Airport;
};

export const TabsNavigation = ({ tabs, onChange, selectedAirport }: Props) => {
	const [activeTab, setActiveTab] = useState(tabs[0].value);

	const handleTabClick = (value: string) => {
		setActiveTab(value);
		if (onChange) onChange(value);
	};

	const router = useRouter();

	const handleClick = () => {
		router.push('/');
	};

	return (
		// <div className='flex flex-col w-full'>
		<div className=' flex flex-col items-center w-full'>
			<h1 className='text-4xl font-gotham font-extrabold bg-linear-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent flex items-center justify-center p-5 mt-15'>
				{selectedAirport.airport_name}
			</h1>
			<nav
				className='flex items-center justify-between space-x-3 min-w-[1000px] px-40 bg-gray-800 rounded-full mt-15 text-3xl border-b border-gray-700'
				aria-label='Tabs'>
				{tabs.map((tab) => (
					<button
						key={tab.value}
						onClick={() => handleTabClick(tab.value)}
						className={`px-4 py-2 font-medium text-sm rounded-full
              ${
								activeTab === tab.value
									? 'bg-blue-600 text-white'
									: 'text-gray-300 hover:text-white hover:bg-gray-800'
							}`}>
						{tab.label}
					</button>
				))}
			</nav>

			<div className='mt-10 p-4 backdrop-blur-md rounded-lg shadow-md min-h-[200px] min-w-[1000px] relative overflow-hidden inset-0 bg-[url("/airplane.svg")] bg-contain bg-no-repeat bg-top-right z-0'>
				<div className='absolute inset-0 z-10 bg-linear-to-tr from-[rgba(63,73,95,0.7)] to-[rgba(14,25,52,1)]'></div>

				<div className='relative z-20'>
					<div className='flex justify-baseline'>
						{activeTab === 'Información General' && (
							<Image
								src='/Info Circle.svg'
								alt='flight'
								width={28}
								height={28}
								className='inline-block ml-2'
							/>
						)}
						{activeTab === 'Ubicación' && (
							<Image
								src='/Map Point.svg'
								alt='flight'
								width={28}
								height={28}
								className='inline-block ml-2'
							/>
						)}
						{activeTab === 'Zona horaria' && (
							<Image
								src='/Global.svg'
								alt='flight'
								width={28}
								height={28}
								className='inline-block ml-2'
							/>
						)}
						<h2 className='text-4xl ml-3 font-gotham font-extrabold bg-linear-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent'>
							{activeTab}
						</h2>
					</div>
					{activeTab === 'Información General' && (
						<div className='mt-4'>
							<p className='text-xl mt-4 text-white'>
								Codigo IATA: {selectedAirport.iata_code}
							</p>
							<p className='text-xl mt-4 text-white'>
								Codigo ICAO: {selectedAirport.icao_code}
							</p>
							<p className='text-xl mt-4 text-white'>
								Pais: {selectedAirport.airport_name}
							</p>
							<p className='text-xl mt-4 text-white'>
								Ciudad: {selectedAirport.timezone}
							</p>
						</div>
					)}

					{activeTab === 'Ubicación' && (
						<div className='mt-4'>
							<p className='text-xl mt-4 text-white'>
								Latitud: {selectedAirport.latitude}
							</p>
							<p className='text-xl mt-4 text-white'>
								Longitud: {selectedAirport.longitude}
							</p>
						</div>
					)}

					{activeTab === 'Zona horaria' && (
						<div className='mt-4'>
							<p className='text-xl mt-4 text-white'>
								Zona horaria: {selectedAirport.timezone}
							</p>
						</div>
					)}
				</div>
			</div>
			{activeTab === 'Ubicación' && (
				<div className='mt-5 p-4 backdrop-blur-md rounded-lg shadow-md min-h-[200px] min-w-[1000px] relative overflow-hidden inset-0 bg-[url("/airplane.svg")] bg-contain bg-no-repeat bg-top-right z-0'>
					<div className='absolute inset-0 z-10 bg-linear-to-tr from-[rgba(63,73,95,0.7)] to-[rgba(14,25,52,1)]'></div>

					<div className='relative z-20'>
						<div className='flex justify-baseline'></div>
						<MapView
							latitude={selectedAirport.latitude}
							longitude={selectedAirport.longitude}
						/>
					</div>
				</div>
			)}

			<button
				onClick={handleClick}
				style={{
					padding: '8px 16px',
					backgroundColor: '#0070f3',
					color: 'white',
					border: 'none',
					borderRadius: '4px',
					cursor: 'pointer',
					marginTop: '10px',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
				}}>
				Volver a Inicio
			</button>
		</div>
	);
};
