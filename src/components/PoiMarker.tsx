import { Marker } from 'react-leaflet';
import L from 'leaflet';
import type { PoiSummary } from '../types/poi';

function createMarkerIcon(completed: boolean, isClosest: boolean = false) {
	const color = completed ? '#1D9E75' : isClosest ? '#F5C400' : '#E53935';

	const inner = completed
		? `<svg viewBox="0 0 24 24" style="width:11px;height:11px;stroke:#fff;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;transform:rotate(45deg)">
        <polyline points="20 6 9 17 4 12"></polyline>
       </svg>`
		: isClosest
			? `<svg viewBox="0 0 24 24" style="width:11px;height:11px;stroke:#fff;fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;transform:rotate(45deg)">
        <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
       </svg>`
			: '';
	return L.divIcon({
		className: '',
		iconSize: [28, 28],
		iconAnchor: [14, 28],
		html: `
      <div style="
        width:28px;height:28px;border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);background:${color};
        border:2.5px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.3);
        display:flex;align-items:center;justify-content:center
      ">${inner}</div>
    `,
	});
}

interface Props {
	poi: PoiSummary;
	isClosest?: boolean;
	onClick?: (poi: PoiSummary) => void;
}

export function PoiMarker({ poi, isClosest = false, onClick }: Props) {
	return (
		<Marker
			position={[poi.location.lat, poi.location.lon]}
			icon={createMarkerIcon(poi.completed, isClosest)}
			eventHandlers={{ click: () => onClick?.(poi) }}
		/>
	);
}
