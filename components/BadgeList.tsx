import type { Badge } from "@/lib/types";

type BadgeListProps = {
  badges: Badge[];
};

export function BadgeList({ badges }: BadgeListProps) {
  return (
    <ul className="badge-grid" aria-label="Badge list">
      {badges.map((badge) => (
        <li
          key={badge.id}
          className={`badge-item ${badge.unlocked ? "" : "badge-item--locked"}`.trim()}
        >
          <div className="badge-icon" aria-hidden="true">
            {badge.icon}
          </div>

          <div>
            <p className="badge-name">{badge.name}</p>
            <p className="badge-description">{badge.description}</p>
            <span
              className={`badge-status ${
                badge.unlocked ? "badge-status--unlocked" : "badge-status--locked"
              }`}
            >
              {badge.unlocked ? "Unlocked" : "Locked"}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}