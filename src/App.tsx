import { Routes, Route } from 'react-router-dom';
import { Report } from './pages/Report';
import { MapView } from './components/MapView';
import { Navbar } from './components/Navbar';
import { usePois } from './hooks/usePois';
import { BottomSheet } from './components/BottomSheet';
import { SheetContent } from './components/SheetContent';
import { useGeolocation } from './hooks/useGeolocation';

export default function App() {
	const { pois, loading, error, completedCount, toggleComplete, selected, selectPoi, deselectPoi } =
		usePois();
	const location = useGeolocation();
	if (loading) return <p>Loading…</p>;
	if (error) return <p>Error: {error}</p>;
	if (pois.length == 0) return <p>No coordinates found</p>;
	const totalPois = pois.length;

	return (
		<Routes>
			<Route
				path="/"
				element={
					<div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
						<Navbar totalPois={totalPois} completedPois={completedCount} geolocation={location}/>
						<MapView pois={pois} onPoiClick={selectPoi} geolocation={location}/>
						<BottomSheet
							isOpen={selected !== null}
							onClose={() => {
								deselectPoi();
							}}
						>
							{selected && (
								<SheetContent
									poi={selected}
									onToggleComplete={(poi, notes, image, winKeyImage) => {
										toggleComplete(poi, notes, image, winKeyImage);
									}}
									onClose={() => {
										deselectPoi();
									}}
								/>
							)}
						</BottomSheet>
					</div>
				}
			/>
			<Route path="/report" element={<Report />} />
		</Routes>
	);
}
