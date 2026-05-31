import L from "leaflet";
import { Marker, Popup } from "react-leaflet";
import type { GeolocationState } from "../hooks/useGeolocation";

export function LocationMarker({ geolocation }: { geolocation: GeolocationState }) {
	const { loaded, coordinates, error } = geolocation;
    
	if (!loaded || error || !coordinates.lat || !coordinates.lng) return null;

	const icon = L.divIcon({
		className: '',
		iconSize: [16, 16],
		iconAnchor: [8, 8],
		html: `<div style="
      width:16px;
      height:16px;
      border-radius:50%;
      background:#007AFF;
      border:2.5px solid #fff;
      box-shadow:0 2px 8px rgba(0,0,0,.3)
    "></div>`,
	});

	return (
		<Marker position={[coordinates.lat, coordinates.lng]} icon={icon}>
			<Popup>Du er her</Popup>
		</Marker>
	);
}
