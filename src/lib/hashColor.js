const COLORS = [
    "var(--colorA)",
    "var(--colorB)",
    "var(--colorC)",
    "var(--colorD)",
    "var(--colorE)",
    "var(--colorF)",
    "var(--colorG)",
];

export function hashToColor(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return COLORS[Math.abs(hash) % COLORS.length];
}


const SEVERITY_COLORS = {
    CRITICAL: "var(--danger)",
    HIGH:     "var(--warning)",
    MEDIUM:   "var(--info)",
    LOW:      "var(--success)",
};

const DEFAULT_SEVERITY_COLOR = "var(--text-secondary)";

export function hashToColorSeverity(severity) {
    if (typeof severity !== "string") return DEFAULT_SEVERITY_COLOR;
    return SEVERITY_COLORS[severity.toUpperCase()] ?? DEFAULT_SEVERITY_COLOR;
}