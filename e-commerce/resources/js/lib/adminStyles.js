const COLOR_CLASSES = {
    primary: { soft: 'bg-primary/10 text-primary', solid: 'bg-primary' },
    secondary: { soft: 'bg-secondary/10 text-secondary', solid: 'bg-secondary' },
    success: { soft: 'bg-success/10 text-success', solid: 'bg-success' },
    info: { soft: 'bg-info/10 text-info', solid: 'bg-info' },
    warning: { soft: 'bg-warning/10 text-warning', solid: 'bg-warning' },
    danger: { soft: 'bg-danger/10 text-danger', solid: 'bg-danger' },
    accent: { soft: 'bg-accent/10 text-accent', solid: 'bg-accent' },
    dark: { soft: 'bg-dark/10 text-dark', solid: 'bg-dark' },
    light: { soft: 'bg-light text-dark', solid: 'bg-light' },
};

const ASPECT_CLASSES = {
    '1x1': 'aspect-square',
    '4x3': 'aspect-[4/3]',
};

export function adminColorClasses(color, variant = 'soft') {
    const classes = COLOR_CLASSES[color]?.[variant];

    if (!classes) {
        throw new RangeError(`Unsupported admin color or variant: ${color}/${variant}`);
    }

    return classes;
}

export function adminAspectClass(ratio) {
    const classes = ASPECT_CLASSES[ratio];

    if (!classes) {
        throw new RangeError(`Unsupported admin aspect ratio: ${ratio}`);
    }

    return classes;
}

export function setAdminSidebarOpen(isOpen) {
    const sidebar = document.getElementById('dashboardSidebar');

    if (!sidebar) {
        return;
    }

    sidebar.classList.toggle('is-open', isOpen);
}
