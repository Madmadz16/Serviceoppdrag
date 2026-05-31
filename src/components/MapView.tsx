import { MapContainer, TileLayer } from 'react-leaflet';
import { PoiMarker } from './PoiMarker';
import type { PoiSummary } from '../types/poi';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import type { GeolocationState } from '../hooks/useGeolocation';
import { LocationMarker } from './LocationMarker';
import { getClosestPoi, getDistance } from '../utils/distance';

delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
	iconUrl: markerIcon,
	iconRetinaUrl: markerIcon2x,
	shadowUrl: markerShadow,
});

interface MapViewProps {
	pois: PoiSummary[];
	onPoiClick: (poi: PoiSummary) => void;
	geolocation: GeolocationState;
}

function formatDistance(metres: number): string {
	return metres >= 1000 ? `${(metres / 1000).toFixed(1)} km` : `${Math.round(metres)} m`;
}

export function MapView({ pois, onPoiClick, geolocation }: MapViewProps) {
	const closest =
		geolocation.coordinates.lat && geolocation.coordinates.lng
			? getClosestPoi(geolocation.coordinates.lat, geolocation.coordinates.lng, pois)
			: null;

	function openInMaps() {
		if (!closest) return;
		const url = `https://www.google.com/maps/dir/?api=1&destination=${closest.location.lat},${closest.location.lon}&travelmode=driving`;
		window.open(url, '_blank');
	}
	return (
		<div style={{ position: 'relative', flex: 1 }}>
			<MapContainer
				style={{ flex: 1, height: '100%', width: '100%' }}
				className="map-container"
				center={[59.9127, 10.7318]}
				zoom={11}
			>
				<TileLayer
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
					attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
				/>
				<LocationMarker geolocation={geolocation} />
				{pois.map((poi) => (
					<PoiMarker
						key={poi.id}
						poi={poi}
						isClosest={closest?.id === poi.id}
						onClick={onPoiClick}
					/>
				))}
			</MapContainer>
			{closest && geolocation.coordinates.lat && geolocation.coordinates.lng && (
				<div className="next-pill" onClick={openInMaps}>
					<svg viewBox="0 0 24 24">
						<polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
					</svg>
					<div>
						<span className="next-pill-lbl">Foreslått neste</span>
						<span className="next-pill-name">
							{closest.name} ·
							{formatDistance(
								getDistance(
									geolocation.coordinates.lat,
									geolocation.coordinates.lng,
									closest.location.lat,
									closest.location.lon,
								),
							)}
						</span>
					</div>
				</div>
			)}
		</div>
	);
}
