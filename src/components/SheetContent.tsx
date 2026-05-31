import type { Poi } from '../types/poi';
import React, { useRef, useState } from 'react';

interface SheetProps {
	poi: Poi;
	onToggleComplete: (poi: Poi, notes: string, image?: File, windowsKeyImage?: File) => void;
	onClose: () => void;
}

export function SheetContent({ poi, onToggleComplete, onClose }: SheetProps) {
	const [preview, setPreview] = useState<string | null>(null);
	const [winPreview, setWinPreview] = useState<string | null>(null);
	const [image, setImage] = useState<File | undefined>();
	const [windowsKeyImage, setWindowsKeyImage] = useState<File | undefined>();
	const [note, setNote] = useState<string>('');
	const inputRef = useRef<HTMLInputElement>(null);
	const winInputRef = useRef<HTMLInputElement>(null);

	const completed = poi.completed;
	const completedTime = poi.completedTime ? new Date(poi.completedTime) : null;

	function handleChange(target: string, e: React.ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0];
		if (!file) return;
		if (target === 'winKey') {
			setWinPreview(URL.createObjectURL(file));
			setWindowsKeyImage(file);
		} else {
			setPreview(URL.createObjectURL(file));
			setImage(file);
		}
	}

	const openGoogleMaps = () => {
		window.open(
			`https://www.google.com/maps/dir/?api=1&destination=${poi.location.lat},${poi.location.lon}`,
			'_blank',
			'noreferrer',
		);
	};

	function removeImage(target: string, e: React.MouseEvent) {
		e.preventDefault();
		e.stopPropagation();
		if (target === 'winKey') {
			setWinPreview(null);
		} else {
			setPreview(null);
		}
	}

	return (
		<>
			<div className="sheet-head">
				<div
					className="status-circle"
					onClick={() => onToggleComplete(poi, note, image, windowsKeyImage)}
				>
					<svg viewBox="0 0 24 24">
						{completed && (
							<>
								<polyline points="20 6 9 17 4 12"></polyline>
							</>
						)}
					</svg>
				</div>
				<div className="sheet-name">{poi.name}</div>
				<button className="sheet-close" onClick={onClose}>
					<svg viewBox="0 0 24 24">
						<line x1="18" y1="6" x2="6" y2="18"></line>
						<line x1="6" y1="6" x2="18" y2="18"></line>
					</svg>
				</button>
			</div>
			{completed && completedTime && (
				<div id="sheetStamp" className="stamp">
					<svg viewBox="0 0 24 24">
						<circle cx="12" cy="12" r="10"></circle>
						<polyline points="12 6 12 12 16 14"></polyline>
					</svg>
					<span>Fullført: {completedTime.toLocaleString()}</span>
				</div>
			)}
			<div className="input-container">
				<p>Comment</p>
				<textarea
					className="input-field"
					name="note"
					placeholder="Add a comment"
					value={note}
					onChange={(e) => setNote(e.target.value)}
				/>
			</div>
			<div className="input-container">
				<p>Image</p>
				<div className="img-upload input-field" onClick={() => inputRef.current?.click()}>
					<input
						ref={inputRef}
						type="file"
						accept="image/*"
						capture="environment"
						onChange={(e) => handleChange('preview', e)}
						hidden
					/>
					{preview ? (
						<>
							<img src={preview} />
							<button className="img-remove" onClick={(e) => removeImage('preview', e)}>
								<svg viewBox="0 0 24 24">
									<line x1="18" y1="6" x2="6" y2="18" />
									<line x1="6" y1="6" x2="18" y2="18" />
								</svg>
							</button>
						</>
					) : (
						<div className="img-inner">
							<svg viewBox="0 0 24 24">
								<rect x="3" y="3" width="18" height="18" rx="2" />
								<circle cx="8.5" cy="8.5" r="1.5" />
								<polyline points="21 15 16 10 5 21" />
							</svg>
							<span>Ta bilde eller velg fra galleri</span>
						</div>
					)}
				</div>
			</div>
			<div className="input-container">
				<p>Windows Key Image</p>
				<div className="img-upload input-field" onClick={() => winInputRef.current?.click()}>
					<input
						ref={winInputRef}
						type="file"
						accept="image/*"
						capture="environment"
						onChange={(e) => handleChange('winKey', e)}
						hidden
					/>
					{winPreview ? (
						<>
							<img src={winPreview} />
							<button className="img-remove" onClick={(e) => removeImage('winKey', e)}>
								<svg viewBox="0 0 24 24">
									<line x1="18" y1="6" x2="6" y2="18" />
									<line x1="6" y1="6" x2="18" y2="18" />
								</svg>
							</button>
						</>
					) : (
						<div className="img-inner">
							<svg viewBox="0 0 24 24">
								<rect x="3" y="3" width="18" height="18" rx="2" />
								<circle cx="8.5" cy="8.5" r="1.5" />
								<polyline points="21 15 16 10 5 21" />
							</svg>
							<span>Ta bilde eller velg fra galleri</span>
						</div>
					)}
				</div>
			</div>
			<div className="input-container">
				<input
					type="button"
					value={completed ? 'Angre fullføring' : 'Merk som fullført'}
					className={`done-btn ${completed ? 'undo' : 'mark'}`}
					onClick={() => onToggleComplete(poi, note, image, windowsKeyImage)}
				/>
			</div>
			<div className="input-container">
				<button className="nav-link" onClick={() => openGoogleMaps()} type="button">
					<svg viewBox="0 0 24 24">
						<polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
					</svg>
					Naviger hit i Google Maps
				</button>
			</div>
		</>
	);
}
