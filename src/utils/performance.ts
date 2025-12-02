import { onCLS, onFCP, onINP, onLCP, onTTFB, Metric } from 'web-vitals';

export interface PerformanceMetrics {
    FCP?: number;
    LCP?: number;
    CLS?: number;
    INP?: number;
    TTFB?: number;
}

/**
 * Report Web Vitals metrics to a callback function
 * Used for performance monitoring and optimization
 * 
 * @param onPerfEntry - Callback function to handle performance metrics
 */
export const reportWebVitals = (onPerfEntry?: (metric: Metric) => void) => {
    if (onPerfEntry && onPerfEntry instanceof Function) {
        onCLS(onPerfEntry);
        onFCP(onPerfEntry);
        onINP(onPerfEntry);
        onLCP(onPerfEntry);
        onTTFB(onPerfEntry);
    }
};

/**
 * Log performance metrics to console (development only)
 */
export const logWebVitals = () => {
    const metrics: PerformanceMetrics = {};

    reportWebVitals((metric: Metric) => {
        metrics[metric.name as keyof PerformanceMetrics] = metric.value;

        console.log(
            `%c${metric.name}%c ${metric.value.toFixed(2)}ms`,
            'color: #3b82f6; font-weight: bold',
            'color: #06b6d4'
        );

        // Warn if metrics are poor
        if (metric.name === 'FCP' && metric.value > 1200) {
            console.warn('⚠️ FCP is above target (>1.2s)', metric.value);
        }
        if (metric.name === 'LCP' && metric.value > 2500) {
            console.warn('⚠️ LCP is above target (>2.5s)', metric.value);
        }
        if (metric.name === 'CLS' && metric.value > 0.1) {
            console.warn('⚠️ CLS is above target (>0.1)', metric.value);
        }
    });

    return metrics;
};

/**
 * Custom performance mark
 * Use to measure custom operations
 */
export const mark = (name: string) => {
    if (typeof window !== 'undefined' && window.performance) {
        window.performance.mark(name);
    }
};

/**
 * Measure time between two marks
 */
export const measure = (name: string, startMark: string, endMark: string) => {
    if (typeof window !== 'undefined' && window.performance) {
        try {
            window.performance.measure(name, startMark, endMark);
            const measure = window.performance.getEntriesByName(name)[0];
            console.log(`⏱️ ${name}: ${measure.duration.toFixed(2)}ms`);
            return measure.duration;
        } catch (e) {
            console.error('Performance measure failed:', e);
        }
    }
    return 0;
};

export default reportWebVitals;
