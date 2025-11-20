/** @format */

import DetailAirport from './DetailAirport';

type Props = {
	params: { iata_code: string };
};

export default async function AirportDetailPage({ params }: Props) {
	//Params puede venir como una Promise por lo cual se usa async/await
	const { iata_code } = await params;

	return <DetailAirport iata_code={iata_code} />;
}
