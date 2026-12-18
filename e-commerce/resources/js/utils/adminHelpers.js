import { PALETTE } from "@/lib/adminData";

// Number formatting used by chart tooltips and axes (same rules as ChartHandler.formatValue)
export function formatValue(value, format, compact) {
    const number = Number(value);

    if (value === null || value === undefined || Number.isNaN(number)) {
        return '';
    }

    const options = compact
        ? { notation: 'compact', maximumFractionDigits: 1 }
        : { maximumFractionDigits: 2 };

    if (format === 'currency') {
        return new Intl.NumberFormat('en-US', {
            ...options,
            style: 'currency',
            currency: 'USD',
        }).format(number);
    }

    const formatted = new Intl.NumberFormat('en-US', options).format(number);

    return format === 'percent' ? formatted + '%' : formatted;
}

export function resolveColor(name) {
     if (typeof name !== 'string' || !name) {
        return PALETTE.primary;
    }

    if (name.charAt(0) === '#') {
        return name;
    }

    return PALETTE[name] || PALETTE.primary;
}

export function prefersReducedMotion() {
    return (
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
}

// Deep merge of plain objects; arrays and other values from source replace the target value
export function mergeOptions(target, source) {
    const result = { ...target };

    Object.keys(source).forEach((key) => {
        const value = source[key];
        const isObject =
            value !== null &&
            typeof value === 'object' &&
            !Array.isArray(value);
        const targetIsObject =
            result[key] !== null &&
            typeof result[key] === 'object' &&
            !Array.isArray(result[key]);

        result[key] =
            isObject && targetIsObject
                ? mergeOptions(result[key], value)
                : value;
    });

    return result;
}

// Defaults for each chart type used on this page (see ChartHandler.getTypeOptions)
export function typeOptions(config, type, theme) {
    const series = config.series || [];

    if (config.sparkline) {
        return {
            stroke: { curve: 'smooth', width: type === 'bar' ? 0 : 2 },
            fill:
                type === 'area'
                    ? {
                          type: 'gradient',
                          gradient: {
                              opacityFrom: 0.45,
                              opacityTo: 0,
                              stops: [0, 100],
                          },
                      }
                    : { opacity: 1 },
            plotOptions: { bar: { columnWidth: '60%', borderRadius: 2 } },
            tooltip: {
                fixed: { enabled: false },
                x: { show: false },
                marker: { show: false },
                y: { title: { formatter: () => '' } },
            },
        };
    }

    switch (config.type) {
        case 'line': {
            const lastIndex = series.length - 1;
            const options = {
                stroke: {
                    curve: 'smooth',
                    width: series.map((item) =>
                        item.type === 'column' ? 0 : 3,
                    ),
                },
                fill: {
                    type: series.map((item) =>
                        item.type === 'area' ? 'gradient' : 'solid',
                    ),
                    opacity: series.map((item) =>
                        item.type === 'area' ? 0.3 : 1,
                    ),
                    gradient: {
                        opacityFrom: 0.35,
                        opacityTo: 0,
                        stops: [0, 100],
                    },
                },
                plotOptions: {
                    bar: {
                        columnWidth: '50%',
                        borderRadius: 5,
                        borderRadiusApplication: 'end',
                    },
                },
                markers: { size: 0, hover: { size: 5 } },
            };

            // first series on the left axis, last series on a second axis to the right
            if (config.dualAxis && series.length > 1) {
                options.yaxis = series.map((item, index) => ({
                    seriesName:
                        index === lastIndex ? item.name : series[0].name,
                    opposite: index === lastIndex,
                    show: index === 0 || index === lastIndex,
                    labels: { formatter: theme.axisFormatter },
                }));
            }

            return options;
        }

        case 'funnel':
            return {
                plotOptions: {
                    bar: {
                        horizontal: true,
                        isFunnel: true,
                        borderRadius: 4,
                        barHeight: '82%',
                    },
                },
                dataLabels: {
                    enabled: true,
                    formatter: (value, context) =>
                        context.w.globals.labels[context.dataPointIndex] +
                        ': ' +
                        theme.valueFormatter(value),
                    dropShadow: { enabled: false },
                    style: { fontSize: '12px', fontWeight: 600 },
                },
                legend: { show: false },
                grid: { show: false },
                yaxis: { labels: { show: false } },
            };

        case 'pie':
            return {
                labels: config.labels || [],
                legend: { position: 'bottom', horizontalAlign: 'center' },
                stroke: { width: 3, colors: ['#FFFFFF'] },
                plotOptions: {
                    pie: {
                        expandOnClick: true,
                        donut: {
                            size: '72%',
                            labels: {
                                show: Boolean(config.total),
                                name: {
                                    fontSize: '13px',
                                    color: theme.mutedColor,
                                },
                                value: {
                                    fontSize: '24px',
                                    fontWeight: 700,
                                    color: theme.strongColor,
                                    formatter: (value) =>
                                        theme.valueFormatter(value),
                                },
                                total: config.total
                                    ? {
                                          show: true,
                                          label: config.total.label,
                                          color: theme.mutedColor,
                                          formatter: () => config.total.value,
                                      }
                                    : { show: false },
                            },
                        },
                    },
                },
            };

        case 'radialBar':
            return {
                labels: config.labels || [],
                legend: { show: false },
                stroke: { lineCap: 'round' },
                plotOptions: {
                    radialBar: {
                        hollow: { size: series.length > 1 ? '34%' : '62%' },
                        track: {
                            background: theme.trackColor,
                            strokeWidth: '100%',
                            margin: 6,
                        },
                        dataLabels: {
                            name: {
                                fontSize: '13px',
                                color: theme.mutedColor,
                                offsetY: -6,
                            },
                            value: {
                                fontSize: '26px',
                                fontWeight: 700,
                                color: theme.strongColor,
                                offsetY: 6,
                                formatter: (value) =>
                                    theme.valueFormatter(value),
                            },
                            total: config.total
                                ? {
                                      show: true,
                                      label: config.total.label,
                                      color: theme.mutedColor,
                                      formatter: () => config.total.value,
                                  }
                                : { show: false },
                        },
                    },
                },
            };

        case 'heatmap':
            return {
                legend: { show: false },
                stroke: { width: 3, colors: ['#FFFFFF'] },
                plotOptions: {
                    heatmap: {
                        radius: 6,
                        enableShades: true,
                        shadeIntensity: 0.65,
                    },
                },
                grid: { padding: { left: 0, right: 0 } },
                yaxis: { labels: { formatter: (value) => value } },
            };

        default:
            return {};
    }
}

// Builds full ApexCharts options from a chart config, the same way ChartHandler.buildOptions does
export function chartOptions(config) {
    const type = config.type === 'funnel' ? 'bar' : config.type;
    const format = config.format || 'number';
    const isDark = config.theme === 'dark';
    const theme = {
        mutedColor: isDark ? 'rgba(255, 255, 255, .75)' : PALETTE.secondary,
        strongColor: isDark ? '#FFFFFF' : PALETTE.dark,
        trackColor: isDark ? 'rgba(255, 255, 255, .15)' : PALETTE.track,
        valueFormatter: (value) => formatValue(value, format, false),
        axisFormatter: (value) => formatValue(value, format, true),
    };
    const fontFamily =
        typeof document !== 'undefined' && document.body
            ? window.getComputedStyle(document.body).fontFamily
            : 'inherit';

    const options = {
        chart: {
            type,
            height: config.height || 300,
            stacked: Boolean(config.stacked),
            fontFamily,
            foreColor: theme.mutedColor,
            parentHeightOffset: 0,
            toolbar: { show: false },
            zoom: { enabled: false },
            sparkline: { enabled: Boolean(config.sparkline) },
            animations: {
                enabled: !prefersReducedMotion(),
                speed: 900,
                animateGradually: { enabled: true, delay: 90 },
                dynamicAnimation: { enabled: true, speed: 450 },
            },
        },
        series: config.series,
        colors: (config.colors || ['primary']).map((color) =>
            resolveColor(color),
        ),
        dataLabels: { enabled: false },
        legend: {
            show: config.legend !== false && !config.sparkline,
            position: 'top',
            horizontalAlign: 'left',
            fontWeight: 500,
            itemMargin: { horizontal: 10, vertical: 4 },
        },
        grid: {
            borderColor: PALETTE.border,
            strokeDashArray: 4,
            padding: { left: 8, right: 8 },
            xaxis: { lines: { show: false } },
        },
        tooltip: {
            theme: 'light',
            y: { formatter: theme.valueFormatter },
        },
        xaxis: {
            categories: config.categories || [],
            axisBorder: { show: false },
            axisTicks: { show: false },
            labels: { style: { fontSize: '12px' } },
        },
        yaxis: {
            labels: { formatter: theme.axisFormatter },
        },
    };

    return mergeOptions(options, typeOptions(config, type, theme));
}

// Same defaults as ChartHandler.buildOptions
export function baseOptions(config) {
    return {
        chart: {
            type: config.type,
            height: config.height || 300,
            stacked: Boolean(config.stacked),
            foreColor: PALETTE.secondary,
            parentHeightOffset: 0,
            toolbar: { show: false },
            zoom: { enabled: false },
            sparkline: { enabled: Boolean(config.sparkline) },
            animations: {
                enabled: true,
                speed: 900,
                animateGradually: { enabled: true, delay: 90 },
                dynamicAnimation: { enabled: true, speed: 450 },
            },
        },
        series: config.series,
        colors: (config.colors || ['primary']).map(
            (name) => PALETTE[name] || PALETTE.primary,
        ),
        dataLabels: { enabled: false },
        legend: {
            show: config.legend !== false && !config.sparkline,
            position: 'top',
            horizontalAlign: 'left',
            fontWeight: 500,
            itemMargin: { horizontal: 10, vertical: 4 },
        },
        grid: {
            borderColor: PALETTE.border,
            strokeDashArray: 4,
            padding: { left: 8, right: 8 },
            xaxis: { lines: { show: false } },
        },
        tooltip: {
            theme: 'light',
            y: { formatter: (value) => formatValue(value, config) },
        },
        xaxis: {
            categories: config.categories || [],
            axisBorder: { show: false },
            axisTicks: { show: false },
            labels: { style: { fontSize: '12px' } },
        },
        yaxis: {
            labels: { formatter: (value) => formatValue(value, config, true) },
        },
    };
}

// Returns the config with the categories and series of the selected range
export function withRange(config, key) {
    const range = config.ranges ? config.ranges[key] : null;

    if (!range) {
        return config;
    }

    return {
        ...config,
        series: range.series,
        categories: range.categories || config.categories,
    };
}

export function showChartError(element, id, message, error, isCompact) {
    console.error('Chart #' + id + ': ' + message, error || '');

    // small charts (sparklines) get a short message that fits inside the card
    if (isCompact) {
        element.classList.add(
            'flex',
            'items-center',
            'justify-center',
            'text-[10px]',
            'leading-tight',
            'text-center',
            'opacity-60',
        );
        element.textContent = 'Chart unavailable';
        return;
    }

    element.classList.add(
        'flex',
        'items-center',
        'justify-center',
        'p-4',
        'border',
        'border-brand/10',
        'text-sm',
        'text-brand-muted',
    );
    element.textContent = 'This chart could not be loaded.';
}

export function buildOptions(config) {
  return mergeOptions(mergeOptions(baseOptions(config), typeOptions(config)), config.options || {});
}

export function getColor(name) {
    if (typeof name !== 'string' || !name) {
        return PALETTE.primary;
    }

  if (name.charAt(0) === '#') {
    return name;
  }

  return PALETTE[name] || PALETTE.primary;
}

export function sparklineOptions(config) {
    const options = baseOptions({ ...config, type: 'area', sparkline: true });

    return {
        ...options,
        stroke: { curve: 'smooth', width: 2 },
        fill: {
            type: 'gradient',
            gradient: { opacityFrom: 0.45, opacityTo: 0, stops: [0, 100] },
        },
        plotOptions: { bar: { columnWidth: '60%', borderRadius: 2 } },
        tooltip: {
            ...options.tooltip,
            fixed: { enabled: false },
            x: { show: false },
            marker: { show: false },
            y: { ...options.tooltip.y, title: { formatter: () => '' } },
        },
    };
}

export function barOptions(config) {
  return {
    ...baseOptions({ ...config, type: 'bar' }),
    plotOptions: {
      bar: {
        horizontal: false,
        distributed: false,
        borderRadius: 6,
        borderRadiusApplication: 'end',
        borderRadiusWhenStacked: 'last',
        columnWidth: '55%',
        barHeight: '60%'
      }
    },
    states: { hover: { filter: { type: 'darken' } } }
  };
}