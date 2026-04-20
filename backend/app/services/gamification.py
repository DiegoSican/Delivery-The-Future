from app.models import Badge, GamificationSummary


def get_gamification_summary() -> GamificationSummary:
    xp = 1780
    current_level_start_xp = 1500
    next_level_xp = 2000
    progress_percent = round(((xp - current_level_start_xp) / (next_level_xp - current_level_start_xp)) * 100)

    return GamificationSummary(
        xp=xp,
        level=5,
        currentLevelStartXp=current_level_start_xp,
        nextLevelXp=next_level_xp,
        progressPercent=progress_percent,
        badges=[
            Badge(
                id="first-signal",
                name="First Signal",
                description="Generated the first market insight successfully.",
                icon="⚡",
                unlocked=True,
            ),
            Badge(
                id="streak-7",
                name="7-Day Streak",
                description="Returned to TraderPulse for 7 consecutive days.",
                icon="🔥",
                unlocked=True,
            ),
            Badge(
                id="risk-aware",
                name="Risk Aware",
                description="Reviewed portfolio risk guidance before trading.",
                icon="🛡️",
                unlocked=True,
            ),
            Badge(
                id="elite-analyst",
                name="Elite Analyst",
                description="Reach level 6 to unlock this advanced badge.",
                icon="🏆",
                unlocked=False,
            ),
        ],
    )