import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
    isScrolled = false;
    isMobileMenuOpen = false;
    isAuthenticated = false;
    isHome = true;

    constructor(
        public authService: AuthService,
        private router: Router
    ) {
        this.authService.currentUser.subscribe(user => {
            this.isAuthenticated = !!user;
        });

        this.router.events.pipe(
            filter(event => event instanceof NavigationEnd)
        ).subscribe((event: any) => {
            this.isHome = event.url === '/' || event.url === '/home';
            this.updateHeaderState();
        });
    }

    ngOnInit() {
        this.isHome = this.router.url === '/' || this.router.url === '/home';
        this.updateHeaderState();
    }

    @HostListener('window:scroll', [])
    onWindowScroll() {
        this.updateHeaderState();
    }

    private updateHeaderState() {
        this.isScrolled = window.scrollY > 50 || !this.isHome;
    }

    toggleMobileMenu() {
        this.isMobileMenuOpen = !this.isMobileMenuOpen;
    }

    logout() {
        this.authService.logout();
        this.isMobileMenuOpen = false;
        this.router.navigate(['/']);
    }

    get isAdmin(): boolean {
        return this.authService.isAdmin;
    }

    get isManager(): boolean {
        return this.authService.isManager;
    }

    get isStaff(): boolean {
        return this.authService.isStaff;
    }

    get isMember(): boolean {
        return this.authService.isMember;
    }
}
