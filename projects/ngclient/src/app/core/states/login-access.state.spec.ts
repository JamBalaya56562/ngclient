import { TestBed } from '@angular/core/testing';
import { firstValueFrom, isObservable, Observable, of, throwError } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { PreloadGuard } from '../../app.routes';
import { StatusBarState } from '../components/status-bar/status-bar.state';
import { DuplicatiServer } from '../openapi';
import { WINDOW } from '../providers/window';
import { LoginAccessState, toLoginAccessLevel } from './login-access.state';
import { RelayconfigState } from './relayconfig.state';
import { SysinfoState } from './sysinfo.state';
import { WebModulesState } from './webmodules.state';

describe('LoginAccessState', () => {
  function setup() {
    const status = vi.fn((): Observable<unknown> => of({ authorized: true }));
    const reload = vi.fn();
    const sysinfo = { preload: vi.fn(() => of({})), preloadFilterGroups: vi.fn(() => of({})) };
    const webmodules = { preload: vi.fn(() => of({})) };
    const relay = { relayIsEnabled: () => false, configLoaded: null as Observable<boolean> | null };
    TestBed.configureTestingModule({
      providers: [
        { provide: DuplicatiServer, useValue: { postApiV1AuthStatus: status } },
        { provide: WINDOW, useValue: { location: { reload } } },
        { provide: SysinfoState, useValue: sysinfo },
        { provide: WebModulesState, useValue: webmodules },
        { provide: StatusBarState, useValue: {} },
        { provide: RelayconfigState, useValue: relay },
      ],
    });
    const guard = () => {
      const result = TestBed.runInInjectionContext(() => PreloadGuard());
      return isObservable(result) ? firstValueFrom(result as Observable<unknown>) : result;
    };
    return { state: TestBed.inject(LoginAccessState), status, reload, sysinfo, webmodules, relay, guard };
  }

  it('has full access on a server without the restricted login, and the least access for an unknown level', () => {
    expect(toLoginAccessLevel(undefined)).toBe('Full');
    expect(toLoginAccessLevel('Full')).toBe('Full');
    expect(toLoginAccessLevel('Other')).toBe('Read');
  });

  it.each([
    ['Read', false, false],
    ['Backup', true, false],
    ['Restore', true, true],
    ['Full', true, true],
  ] as const)('gives the level %s its actions', async (level, canBackup, canRestore) => {
    const { state, status } = setup();
    status.mockReturnValue(of({ accessLevel: level, restoreRoots: ['/restore'] }));
    await firstValueFrom(state.load());
    expect(state.isFull()).toBe(level === 'Full');
    expect(state.canBackup()).toBe(canBackup);
    expect(state.canRestore()).toBe(canRestore);
    expect(state.restoreRoots()).toEqual(['/restore']);
    expect(state.canOpen('/restore/7/select-files?a=b')).toBe(canRestore);
    for (const url of ['/', '/?a=b', '/about', '/about/general', '/about/changelog?from-update=true'])
      expect(state.canOpen(url), url).toBe(true);
    for (const url of [
      '/settings',
      '/status',
      '/welcome',
      '/backup/7',
      '/backup/7/log',
      '/commandline',
      '/restore/from-config',
      '/restore-from-files/destination',
      '/restore-draft/7',
      '/about/logs/live',
      '/about/server-settings',
    ])
      expect(state.canOpen(url), url).toBe(level === 'Full');
  });

  it('keeps what is known without an answer, and reloads the page for a login with another level', async () => {
    const { state, status, reload } = setup();
    status.mockReturnValue(of({ accessLevel: 'Backup' }));
    await firstValueFrom(state.load());
    status.mockReturnValue(throwError(() => new Error('offline')));
    await firstValueFrom(state.load());
    expect(state.level()).toBe('Backup');
    expect(reload).not.toHaveBeenCalled();

    status.mockReturnValue(of({ accessLevel: 'Full' }));
    const next = vi.fn();
    state.load().subscribe(next);
    expect(reload).toHaveBeenCalledOnce();
    expect(next).not.toHaveBeenCalled();
    expect(state.level()).toBe('Backup');
  });

  it('only preloads what the login can use', async () => {
    const { status, sysinfo, webmodules, guard } = setup();
    status.mockReturnValue(of({ accessLevel: 'Read' }));
    await guard();
    expect(sysinfo.preload).toHaveBeenCalledOnce();
    expect(sysinfo.preloadFilterGroups).not.toHaveBeenCalled();
    expect(webmodules.preload).not.toHaveBeenCalled();
  });

  it('does not ask for the level through the console', async () => {
    const { status, sysinfo, webmodules, relay, guard } = setup();
    relay.configLoaded = of(true);
    await guard();
    expect(status).not.toHaveBeenCalled();
    expect(sysinfo.preloadFilterGroups).toHaveBeenCalledOnce();
    expect(webmodules.preload).toHaveBeenCalledOnce();
  });
});
