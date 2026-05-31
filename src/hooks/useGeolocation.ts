import { useEffect, useState } from 'react';

const supported = 'geolocation' in navigator;
interface Coordinates {
	lat: number | null;
	lng: number | null;
}

interface GeolocationError {
	code: number;
	message: string;
}

export interface GeolocationState {
	loaded: boolean;
	coordinates: Coordinates;
	error: GeolocationError | null;
}

export function useGeolocation() {
	const [location, setLocation] = useState<GeolocationState>({
		loaded: !supported,
		coordinates: { lat: null, lng: null },
		error: supported ? null : { code: 0, message: 'Geolocation not supported by this browser.' },
	});

	useEffect(() => {
		if (!supported) return;

		navigator.geolocation.getCurrentPosition(
			(position) => {
				setLocation({
					loaded: true,
					coordinates: {
						lat: position.coords.latitude,
						lng: position.coords.longitude,
					},
					error: null,
				});
			},
			(error) => {
				setLocation({
					loaded: true,
					coordinates: { lat: null, lng: null },
					error: { code: error.code, message: error.message },
				});
			},
		);
	}, []);

	return location;
}
