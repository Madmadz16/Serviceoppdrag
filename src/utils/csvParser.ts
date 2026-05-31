import Papa from 'papaparse';
import type { Poi } from '../types/poi';

export function parseCsv(csvText: string): Poi[] {
	const results: Poi[] = [];

	Papa.parse(csvText, {
		header: true,
		skipEmptyLines: true,
		complete: (results_data) => {
			console.log(results_data);

			results.push(
				...(results_data.data as Record<string, string>[])
					.map((row) => ({
						id: row.id,
						name: row.name || '',
						location: {
							lat: parseFloat(row.lat),
							lon: parseFloat(row.lng),
						},
						
					}))
					.filter((p: Poi) => !isNaN(p.location.lat) && !isNaN(p.location.lon)),
			);
		},
	});

	return results;
}
