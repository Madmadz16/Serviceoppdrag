import type { PoiSummary } from "../types/poi";

export function ReportRow({ poi, index }: { poi: PoiSummary; index: number }) {
	return (
		<tr key={poi.id} className={poi.completed ? 'row-done' : 'row-pending'}>
			<td className="col-num">{index}</td>
			<td className="col-name">
				<div className="poi-name">{poi.name}</div>
			</td>
			<td className="col-status">
				{poi.completed ? (
					<span className="status-done">✓ Fullført</span>
				) : (
					<span className="status-pending">– Gjenstår</span>
				)}
			</td>
		</tr>
	);
}