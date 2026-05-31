export interface PoiSummary {
	id: string;
	name: string;
	location: { lat: number; lon: number };
	completed: boolean;
}

export interface Poi extends PoiSummary {
	completedTime: string | null;
	notes: string| null;
	image: string | null;
	winKeyImage: string | null;
}
