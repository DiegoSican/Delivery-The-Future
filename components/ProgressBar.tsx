type ProgressBarProps = {
  label: string;
  value: number;
  max: number;
};

export function ProgressBar({ label, value, max }: ProgressBarProps) {
  const safeMax = max <= 0 ? 1 : max;
  const safeValue = Math.max(0, Math.min(value, safeMax));
  const percentage = Math.round((safeValue / safeMax) * 100);

  return (
    <div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={safeValue}
      >
        <div
          className="progress-fill"
          data-testid="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="progress-meta">
        <span>{safeValue} XP in current level</span>
        <span>{percentage}% to next level</span>
      </div>
    </div>
  );
}