/** @format */

'use client';
import { useAirportsStore } from '@/store/airportsStore';
import { useRouter } from 'next/navigation';
import 'leaflet/dist/leaflet.css';


export default function Home() {
	const router = useRouter();
	const { setSearchParam, searchParam, loading } = useAirportsStore();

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

	return (
		<div className='w-full h-screen items-center justify-center'>
			<main className='flex flex-col items-center my-35 sm:items-center'>
				<h1 className='text-8xl font-gotham font-extrabold bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent'>
					SkyConnect Explorer
				</h1>

				<div className='flex flex-col justify-center items-center mt-30 gap-4'>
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
        my-6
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
				</div>
			</main>
		</div>
	);
}
