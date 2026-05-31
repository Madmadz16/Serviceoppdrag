interface BottomSheetProps {
	isOpen: boolean;
	onClose: () => void;
	children: React.ReactNode;
}

export function BottomSheet({ isOpen, onClose, children }: BottomSheetProps) {
	return (
		<>
			{isOpen && <div className="bottom-sheet-overlay" onClick={onClose} />}
			<div className={`sheet ${isOpen ? 'open' : ''}`}>
				<div className="sheet-handle" onClick={onClose} />
				<div className="padding-side padding-bottom">{children}</div>
			</div>
		</>
	);
}
