import { airportsDummy } from "../data/airportsDummy";

const AIRPORTS_API_URL = `https://api.aviationstack.com/v1/airports?access_key=${process.env.NEXT_PUBLIC_API_KEY}`;  


export const getAirportsAll = async () => { 
  // const response = await fetch(AIRPORTS_API_URL, {cache: 'no-store'});
  // if (!response.ok) {
  //   throw new Error('Fallo la solicitud para obtener los aeropuertos');
  // }

  // const data = await response.json();
  // return data || [];
  await new Promise((resolve) => setTimeout(resolve, 1000)); // Simula un retraso de 1 segundo
  return airportsDummy;
}

export const getAirportById = async (id: string) => {
  const response = await fetch(`${AIRPORTS_API_URL}&id=${id}`, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error('Fallo la solicitud para obtener el aeropuerto por ID');
  }

  const data = await response.json();
  return data || [];
}