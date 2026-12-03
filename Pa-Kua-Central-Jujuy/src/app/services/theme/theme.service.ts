
import {
    Injectable,
    signal,
    inject,
    PLATFORM_ID
} from '@angular/core';

import { DOCUMENT, isPlatformBrowser } from '@angular/common';

@Injectable({
    providedIn: 'root'
})
export class ThemeService {

    private platformId = inject(PLATFORM_ID);
    private document = inject(DOCUMENT);

    private isBrowser = isPlatformBrowser(this.platformId);

    isDarkMode = signal(false);

    constructor() {
        this.initializeTheme();
    }

    private initializeTheme(): void {

        if (!this.isBrowser) return;

        const savedTheme = localStorage.getItem('theme');

        const isDark = savedTheme === 'dark';

        this.isDarkMode.set(isDark);

        this.applyTheme(isDark);
    }

    toggleTheme(): void {

        const newTheme = !this.isDarkMode();

        this.isDarkMode.set(newTheme);

        this.applyTheme(newTheme);
    }

    private applyTheme(isDark: boolean): void {

        if (!this.isBrowser) return;

        const theme = isDark ? 'dark' : 'light';

        this.document.documentElement.setAttribute(
            'data-bs-theme',
            theme
        );

        localStorage.setItem('theme', theme);
    }
}
