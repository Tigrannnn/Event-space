export default function useSystemTheme(): 'light' | 'dark' {
    const { skin } = document.documentElement.dataset;
    if (skin === 'capsule' || skin === 'ridge') return 'light';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}