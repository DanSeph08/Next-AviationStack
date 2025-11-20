/** @format */

'use client';

import { CardsAirports } from '@/components/CardsAirports';
import { useAirportsStore } from '@/store/airportsStore';
import { Airport } from '@/types/airport';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AirportsPage() {
	const router = useRouter();
	const error = useAirportsStore((state) => state.error);
	const loading = useAirportsStore((state) => state.loading);
	const searchParam = useAirportsStore((state) => state.searchParam);
	const setSearchParam = useAirportsStore((state) => state.setSearchParam);
	const filteredAirports = useAirportsStore((state) => state.filteredAirports);

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearchParam(e.target.value);
	};

	const handleSearchAirport = async () => {
		const { airports, fetchAirports } = useAirportsStore.getState();

		if (!airports || airports.length === 0) {
			await fetchAirports();
		}
		setSearchParam(searchParam);

		router.push('/airports');
	};

	if (loading) return <p className='text-white'>Cargando aeropuertos...</p>;
	if (error) return <p className='text-red-500'>{error}</p>;

	return (
		<>
			<nav className='w-full overflow-auto flex flex-row justify-between px-5'>
				<h1 className='text-4xl ml-5 mt-5 font-gotham font-extrabold bg-linear-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent'>
					<Link href='/'>SkyConnect Explorer</Link>
				</h1>

				<input
					onChange={handleInputChange}
					value={searchParam}
					type='text'
					placeholder='Buscar aeropuertos...'
					className='
        w-[650px]
        h-[45px]
        rounded-full
        bg-white
        text-[#006FEE]
        placeholder:text-[#006FEE]
        my-5
        px-6
        text-base
        shadow-lg
        focus:outline-none
        focus:ring-2
        focus:ring-[#3fa9f5]/50
        transition
        '
				/>
				<button
					onClick={handleSearchAirport}
					disabled={loading}
					className='
          w-[150px]
          h-10
          px-8
					my-5
          rounded-2xl
          flex items-center gap-2
          text-white font-medium
          border border-white
          shadow-lg
          bg-linear-to-r from-[#005fec] to-[#00d3c7]
          hover:opacity-90
          transition
          '>
					🔍 Buscar
				</button>
			</nav>

			<main>
				<section className='p-10 text-white'>
					<div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-6'>
						{filteredAirports &&
							filteredAirports?.map((airport: Airport) => (
								<CardsAirports key={airport.airport_id} {...airport} />
							))}
					</div>
				</section>
			</main>
		</>
	);
}
