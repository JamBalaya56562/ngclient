import { computed, inject, Injectable, signal } from '@angular/core';
import { catchError, defer, NEVER, Observable, of, switchMap, take } from 'rxjs';
import { DuplicatiServer } from '../openapi';
import { WINDOW } from '../providers/window';

/** What a login can do; each level includes the ones before it */
export const LOGIN_ACCESS_LEVELS = ['Read', 'Backup', 'Restore', 'Full'] as const;

export type LoginAccessLevel = (typeof LOGIN_ACCESS_LEVELS)[number];

/** Reads the level the server reports. A server without the restricted login does not report one. */
export function toLoginAccessLevel(value: unknown): LoginAccessLevel {
  if (value === undefined || value === null) return 'Full';
  // A level that is not known here is given the least access, as the server refuses what it does not allow
  return LOGIN_ACCESS_LEVELS.find((level) => level === value) ?? 'Read';
}

/** The pages under /about that show nothing the restricted login is refused */
const RESTRICTED_ABOUT_PAGES = /^\/about(\/(general|changelog|libraries|system-info))?$/;

/**
 * What the current login can do. The server enforces it; the interface uses it to leave out what would be refused.
 */
@Injectable({
  providedIn: 'root',
})
export class LoginAccessState {
  #dupServer = inject(DuplicatiServer);
  #window = inject(WINDOW);

  #level = signal<LoginAccessLevel>('Full');
  #restoreRoots = signal<string[]>([]);
  #isLoaded = false;

  level = this.#level.asReadonly();
  /** The folders the restricted login can restore into, besides the original location */
  restoreRoots = this.#restoreRoots.asReadonly();

  isFull = computed(() => this.#level() === 'Full');
  canBackup = computed(() => this.#level() !== 'Read');
  canRestore = computed(() => this.#level() === 'Restore' || this.#level() === 'Full');

  /** Asks the server what the login can do. Without an answer, what is known already is kept. */
  load(): Observable<unknown> {
    return defer(() => this.#dupServer.postApiV1AuthStatus()).pipe(
      take(1),
      catchError(() => of(null)),
      switchMap((response) => {
        if (!response) return of(null);

        const status = response as { accessLevel?: string; restoreRoots?: string[] };
        const level = toLoginAccessLevel(status.accessLevel);
        if (this.#isLoaded && level !== this.#level()) {
          // Another login is used in the same window, and must not see what was loaded for the previous one
          this.#window.location.reload();
          return NEVER;
        }

        this.#isLoaded = true;
        this.#level.set(level);
        this.#restoreRoots.set(status.restoreRoots ?? []);
        return of(null);
      })
    );
  }

  /** Whether the login can use the page with the given URL */
  canOpen(url: string) {
    if (this.isFull()) return true;

    const path = url.split(/[?#]/)[0].replace(/\/+$/, '');
    if (path === '' || RESTRICTED_ABOUT_PAGES.test(path)) return true;
    return this.canRestore() && /^\/restore(\/|$)/.test(path) && path !== '/restore/from-config';
  }
}
