import { useEffect, useRef } from 'react';
import {
    mergeOptions,
    prefersReducedMotion,
    showChartError,
} from '@/utils/adminHelpers';

export default function Chart({ id, options, label, className = '' }) {
    const ref = useRef(null);
    const chartHeight = Number(options?.chart?.height) || 300;

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return undefined;
        }

        const isCompact = chartHeight < 80;
        element.style.minHeight = `${chartHeight}px`;

        let chart = null;
        let isCancelled = false;

        import('apexcharts')
            .then(({ default: ApexCharts }) => {
                if (isCancelled) {
                    return;
                }

                try {
                    const runtimeOptions = mergeOptions(options, {
                        chart: {
                            fontFamily:
                                window.getComputedStyle(
                                    document.body,
                                ).fontFamily,
                            animations: {
                                enabled: !prefersReducedMotion(),
                            },
                        },
                    });
                    chart = new ApexCharts(element, runtimeOptions);
                    chart.render().catch((error) => {
                        if (!isCancelled) {
                            showChartError(
                                element,
                                id,
                                'chart could not be rendered',
                                error,
                                isCompact,
                            );
                        }
                    });
                } catch (error) {
                    showChartError(
                        element,
                        id,
                        'chart could not be rendered',
                        error,
                        isCompact,
                    );
                }
            })
            .catch((error) => {
                if (!isCancelled) {
                    showChartError(
                        element,
                        id,
                        'ApexCharts could not be loaded',
                        error,
                        isCompact,
                    );
                }
            });

        return () => {
            isCancelled = true;
            chart?.destroy();
        };
    }, [id, options, chartHeight]);

    return (
        <div
            id={id}
            className={'dash-chart ' + className}
            role="img"
            aria-label={label}
            ref={ref}
        />
    );
}
