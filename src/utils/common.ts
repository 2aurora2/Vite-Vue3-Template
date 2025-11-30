export const checkEmptyProperty = <T extends Record<string, unknown>>(obj: T): boolean => {
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            const value = obj[key];
            if (value === '' || value === null || value === undefined) {
                return true;
            }
        }
    }
    return false;
};

export const urlEncode = <T extends Record<string, unknown>>(obj: T): string => {
    const params = new URLSearchParams();

    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            const value = obj[key];
            if (value !== null && value !== undefined) {
                params.append(key, String(value));
            }
        }
    }

    const queryString = params.toString();
    return queryString ? `?${queryString}` : '';
};

/**
 * 防抖函数
 * @param fn 待防抖的函数
 * @param delay 防抖时间，单位ms
 * @returns 已防抖的函数
 */
export function debounce(fn: Function, delay: number) {
    let timer: number | null = null;

    return function (...args: any[]) {
        // @ts-ignore
        const context = this;
        if (timer) clearTimeout(timer);
        timer = window.setTimeout(function () {
            fn.apply(context, args);
        }, delay)
    }
}

/**
 * 节流函数
 * @param fn 待节流的函数
 * @param delay 节流时间，单位ms
 * @returns 已节流的函数
 */
export function throttle(fn: Function, delay: number) {
    let timer: number | null = null;
    return function (...args: any[]) {
        // @ts-ignore
        const context = this;
        if (!timer) {
            timer = window.setTimeout(function () {
                fn.apply(context, args);
                timer = null;
            }, delay)
        }
    }
}