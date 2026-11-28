import { useState, useEffect } from "react";

export function useThemeLocalStorage(){
    const [ theme, setTheme ] =  useState(() => {
        const stored = localStorage.getItem("theme");

        if (stored){
            return stored;
        }

        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    useEffect(() => {
        const root = document.documentElement;
        
        root.setAttribute('data-theme', theme);

        // Agrega o quita la clase dark que MetricUI necesita
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }

        localStorage.setItem('theme', theme);
        localStorage.setItem('metricui-theme', theme);
    }, [theme]);

    return [theme, setTheme];
}