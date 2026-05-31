interface ProgressBarProps {
	totalPois: number;
	completedPois: number;
}

export function ProgressBar({ totalPois, completedPois }: ProgressBarProps) {
    return (
        <div className="navbar-tracker">
            <p>{completedPois} fullført</p>
            <p>{totalPois-completedPois} gjennstår</p>
            <progress style={{ flex: 1 }} value={completedPois} max={totalPois}/>
            <p>{totalPois} totalt</p>
        </div>
    )
}
