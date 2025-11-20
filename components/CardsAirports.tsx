// /** @format */
// 'use client';
// import { Airport } from '@/types/airport';
// import Image from 'next/image';
// import Link from 'next/link';

// export const CardsAirports: React.FC<Airport> = ({ airport_name, iata_code, timezone }) => {
// 	return (
// 		<Link href={`/airports/${iata_code}`} className='block'>
// 			<div className='p-4 backdrop-blur-md rounded-lg shadow-md min-h-[150px] relative overflow-hidden inset-0 bg-[url("/airplane.svg")] bg-contain bg-no-repeat bg-top-right z-0'>
// 				<div
// 					className='absolute inset-0 z-10 
//                 bg-linear-to-tr from-[rgba(63,73,95,0.7)] to-[rgba(14,25,52,1)]'></div>

// 				<div className='relative z-20'>
// 					<p className='flex text-xl font-semibold justify-between '>
// 						{airport_name}
// 						<Image
// 							src='/flight.svg'
// 							alt='flight'
// 							width={28}
// 							height={28}
// 							className='inline-block ml-2'
// 						/>
// 					</p>
// 					<p className='text-xl'>{timezone}</p>
// 					<p className='text-2xl font-gotham mt-15 bg-linear-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent'>
// 						{iata_code}
// 					</p>
// 				</div>
// 			</div>
// 		</Link>
// 	);
// };

/** @format */

import Image from 'next/image';
import Link from 'next/link';
import { Airport } from '@/types/airport';

export const CardsAirports: React.FC<Airport> = ({ airport_name, iata_code, timezone }) => {
  return (
    <Link href={`/airports/${iata_code}`} className='block'>
      <div className='p-4 backdrop-blur-md rounded-lg shadow-md min-h-[150px] relative overflow-hidden inset-0 bg-[url("/airplane.svg")] bg-contain bg-no-repeat bg-top-right z-0'>
        <div className='absolute inset-0 z-10 bg-linear-to-tr from-[rgba(63,73,95,0.7)] to-[rgba(14,25,52,1)]'></div>
        <div className='relative z-20'>
          <p className='flex text-xl font-semibold justify-between'>
            {airport_name}
            <Image src='/flight.svg' alt='flight' width={28} height={28} className='inline-block ml-2' />
          </p>
          <p className='text-xl'>{timezone}</p>
          <p className='text-2xl font-gotham mt-15 bg-linear-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent'>
            {iata_code}
          </p>
        </div>
      </div>
    </Link>
  );
};
