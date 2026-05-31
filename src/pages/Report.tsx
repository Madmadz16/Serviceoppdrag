import { useNavigate } from 'react-router-dom';
import { usePois } from '../hooks/usePois';
import type { PoiSummary } from '../types/poi';
import '../styles/report.css';
import { ReportRow } from '../components/ReportRow';

export function Report() {
	const navigate = useNavigate();
	const { pois, loading, error } = usePois();

	if (loading) return <p>Loading…</p>;
	if (error) return <p>Error: {error}</p>;

	const total = pois.length;
	const completed = pois.filter((p) => p.completed).length;
	const remaining = total - completed;
	const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
	const now = new Date().toLocaleString('nb-NO');

	return (
		<div>
			<div className="report-header">
				<h1>Servicerapport</h1>
				<p>Generert: {now}</p>
			</div>

			<div className="report-summary">
				<div className="sum-item">
					<div className="sum-n">{total}</div>
					<div className="sum-l">Totalt</div>
				</div>
				<div className="sum-item">
					<div className="sum-n">{completed}</div>
					<div className="sum-l">Fullført</div>
				</div>
				<div className="sum-item">
					<div className="sum-n">{remaining}</div>
					<div className="sum-l">Gjenstår</div>
				</div>
				<div className="sum-item">
					<div className="sum-n">{progress}%</div>
					<div className="sum-l">Fremgang</div>
				</div>
			</div>

			<div className="report-actions no-print">
				<button className="btn-back" onClick={() => navigate('/')}>
					← Tilbake til appen
				</button>
				<button className="btn-print" onClick={() => window.print()}>
					🖨 Skriv ut / lagre som PDF
				</button>
			</div>

			<div className="report-table-wrap">
				<table className="report-table">
					<thead>
						<tr>
							<th>#</th>
							<th>Holdeplass</th>
							<th>Status</th>
						</tr>
					</thead>
					<tbody>
						{pois.map((poi: PoiSummary, i: number) => (
							<ReportRow poi={poi} index={i + 1}></ReportRow>
						))}
					</tbody>
				</table>
			</div>

			<div className="report-footer">Serviceoppdrag · {now}</div>
		</div>
	);
}
