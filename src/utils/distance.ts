import type { PoiSummary } from '../types/poi';

export function getDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
	const R = 6371000; // metres
	const φ1 = (lat1 * Math.PI) / 180;
	const φ2 = (lat2 * Math.PI) / 180;
	const Δφ = ((lat2 - lat1) * Math.PI) / 180;
	const Δλ = ((lng2 - lng1) * Math.PI) / 180;
	const a = Math.sin(Δφ / 2) ** 2 + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
	return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function getClosestPoi(lat: number, lng: number, pois: PoiSummary[]): PoiSummary | null {
	const uncompleted = pois.filter((p) => !p.completed);
	if (!uncompleted.length) return null;

	return uncompleted.reduce((closest, poi) => {
		const d = getDistance(lat, lng, poi.location.lat, poi.location.lon);
		const dClosest = getDistance(lat, lng, closest.location.lat, closest.location.lon);
		return d < dClosest ? poi : closest;
	});
}
