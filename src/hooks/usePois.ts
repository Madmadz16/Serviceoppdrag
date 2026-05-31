import { useState, useEffect } from 'react';
import { getPoi, getPois, updatePoi, type UpdatePoiData } from '../services/poiService';
import type { Poi, PoiSummary } from '../types/poi';

export function usePois() {
	const [pois, setPois] = useState<PoiSummary[]>([]);
	const [selected, setSelected] = useState<Poi | null>(null);
	const [loadingSelected, setLoadingSelected] = useState(false);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [completedCount, setCompletedCount] = useState(0);

	useEffect(() => {
		getPois()
			.then((data) => {
				setPois(data);
				setCompletedCount(data.filter((p) => p.completed).length);
			})
			.catch((e) => setError(e.message))
			.finally(() => setLoading(false));
	}, []);

	async function toggleComplete(poi: Poi, notes: string, image?: File, winKeyImage?: File) {
		const now = new Date();
		const completing = !poi.completed;
		const data: UpdatePoiData = {
			completed: completing,
			completedTime: completing ? now.toISOString() : null,
			notes: completing ? notes : null,
			image: completing ? image : null,
			winKeyImage: completing ? winKeyImage : null,
		};

		const updated = await updatePoi(poi.id, data);
		setPois((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
		setSelected(updated);
		setCompletedCount((prev) => (completing ? prev + 1 : prev - 1));
	}

	async function selectPoi(summary: PoiSummary) {
		setLoadingSelected(true);
		const full = await getPoi(summary.id);
		setSelected(full);
		setLoadingSelected(false);
	}

	function deselectPoi() {
		setSelected(null);
	}

	return { pois, loading, error, completedCount, toggleComplete, selected, loadingSelected, selectPoi, deselectPoi };
}
