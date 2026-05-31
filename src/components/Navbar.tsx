import type { GeolocationState } from '../hooks/useGeolocation';
import { ProgressBar } from './ProgressBar';
import { useNavigate } from 'react-router-dom';

interface NavbarProps {
	totalPois: number;
	completedPois: number;
	geolocation: GeolocationState;
}

export function Navbar({ totalPois, completedPois, geolocation }: NavbarProps) {
	const { loaded, coordinates, error } = geolocation;
	const gpsOk = loaded && !error && coordinates.lat !== null;

	const navigate = useNavigate();
	return (
		<nav className="navbar padding-side">
			<div className="navbar-top">
				<span className="navbar-title">Project Name</span>
				<div className="navbar-actions">
					<button onClick={() => navigate('/report')} className={'report-btn-style'}>
						<svg viewBox="0 0 24 24" className={'svg-style'}>
							<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
							<polyline points="14 2 14 8 20 8"></polyline>
							<line x1="16" y1="13" x2="8" y2="13"></line>
							<line x1="16" y1="17" x2="8" y2="17"></line>
							<polyline points="10 9 9 9 8 9"></polyline>
						</svg>
						Rapport
					</button>
					<div className={`gps-pill ${gpsOk ? 'ok' : ''}`}>
						<div className="gps-dot"></div>
						<span>
							{!loaded ? 'Henter GPS…' : error ? 'Ingen GPS' : 'GPS aktiv'}
						</span>
					</div>
				</div>
			</div>
			<ProgressBar totalPois={totalPois} completedPois={completedPois} />
		</nav>
	);
}
