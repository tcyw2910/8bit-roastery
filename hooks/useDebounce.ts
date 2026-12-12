"use client";

import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay: number = 300): T {
    // Store delayed value in state
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        // Start a timer to update debouncedValue after `delay` milliseconds
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Cleanup function: when `value` changes OR when component unmounts, cancelling the previous timer
        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]); 

    // Return settled value
    return debouncedValue;
}