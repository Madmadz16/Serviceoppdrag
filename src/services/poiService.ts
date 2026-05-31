import { pb } from '../lib/pb';
import type { Poi, PoiSummary } from '../types/poi';

export type UpdatePoiData = Partial<Omit<Poi, 'image' | 'winKeyImage'>> & {
	image?: File | string | null;
	winKeyImage?: File | string | null;
};

export async function getPois(): Promise<PoiSummary[]> {
	return pb.collection('Pois').getFullList<PoiSummary>({
		sort: '-completed,id',
		fields: 'id,name,location,completed',
		requestKey: null,
	});
}

export async function getPoi(id: string): Promise<Poi> {
	return pb.collection('Pois').getOne<Poi>(id, { requestKey: null });
}

export async function updatePoi(id: string, data: UpdatePoiData): Promise<Poi> {
	const formData = new FormData();

	Object.entries(data).forEach(([key, value]) => {
		if (value === null) formData.append(key, '');
		else if (value instanceof File) formData.append(key, value);
		else if (typeof value === 'object') formData.append(key, JSON.stringify(value));
		else formData.append(key, String(value));
	});

	return pb.collection('Pois').update<Poi>(id, formData);
}
