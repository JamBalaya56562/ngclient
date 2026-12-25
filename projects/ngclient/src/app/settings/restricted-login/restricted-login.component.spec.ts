import { TestBed } from '@angular/core/testing';
import { ShipDialogService } from '@ship-ui/core/ship-dialog';
import { of, throwError } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { DuplicatiServer, RestrictedLoginDto } from '../../core/openapi';
import { RestrictedLoginComponent } from './restricted-login.component';

describe('RestrictedLoginComponent', () => {
  async function setup(login: RestrictedLoginDto) {
    const put = vi.fn((request: { body: { Level?: string; RestoreRoots?: string[] } }) =>
      of({ Data: { Enabled: true, Level: request.body.Level, RestoreRoots: request.body.RestoreRoots } })
    );
    const remove = vi.fn(() => of({}));
    const open = vi.fn((_component: unknown, options: { closed: (res: boolean) => void }) => options.closed(true));
    TestBed.configureTestingModule({
      providers: [
        {
          provide: DuplicatiServer,
          useValue: {
            getApiV2RestrictedLogin: () => of({ Data: login }),
            putApiV2RestrictedLogin: put,
            deleteApiV2RestrictedLogin: remove,
          },
        },
        { provide: ShipDialogService, useValue: { open } },
      ],
    });
    const fixture = TestBed.createComponent(RestrictedLoginComponent);
    const root = fixture.nativeElement as HTMLElement;
    const settle = async () => {
      fixture.detectChanges();
      await fixture.whenStable();
    };
    await settle();
    const type = async (selector: string, value: string) => {
      const input = root.querySelector<HTMLInputElement>(selector)!;
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await settle();
    };
    const click = async (selector: string) => {
      root.querySelector<HTMLElement>(selector)!.click();
      await settle();
    };
    const save = () => root.querySelector<HTMLButtonElement>('#saveRestrictedLogin')!;
    return { root, put, remove, open, type, click, save };
  }

  it('is turned on with a password that is entered twice', async () => {
    const { root, put, type, click, save } = await setup({ Enabled: false, RestoreRoots: [] });
    expect(root.querySelector('#removeRestrictedLogin')).toBeNull();
    expect(save().textContent).toContain('Turn on');
    expect(save().disabled).toBe(true);

    await type('#restrictedLoginPassword', 'test');
    await type('#restrictedLoginConfirm', 'other');
    expect(root.textContent).toContain('The passwords do not match');
    expect(save().disabled).toBe(true);

    await type('#restrictedLoginConfirm', 'test');
    await type('#restrictedLoginRoots', '/restore\n\n /other ');
    await click('#saveRestrictedLogin');
    expect(put).toHaveBeenCalledExactlyOnceWith({
      body: { Password: 'test', Level: 'Restore', RestoreRoots: ['/restore', '/other'] },
    });
    expect(save().textContent).toContain('Change');
    expect(root.querySelector<HTMLInputElement>('#restrictedLoginPassword')!.value).toBe('');
  });

  it('keeps the password when it is left empty, and sends no folders for a login that can not restore', async () => {
    const { root, put, click } = await setup({ Enabled: true, Level: 'Restore', RestoreRoots: ['/restore'] });
    expect(root.querySelector<HTMLTextAreaElement>('#restrictedLoginRoots')!.value).toBe('/restore');
    await click('input[type=radio][value=Read]');
    expect(root.querySelector('#restrictedLoginRoots')).toBeNull();
    await click('#saveRestrictedLogin');
    expect(put).toHaveBeenCalledExactlyOnceWith({ body: { Password: null, Level: 'Read', RestoreRoots: [] } });
  });

  it('keeps what was entered when the server refuses it', async () => {
    const { root, put, type, click } = await setup({ Enabled: true, Level: 'Restore', RestoreRoots: [] });
    put.mockReturnValue(throwError(() => new Error('not a full path')) as never);
    await type('#restrictedLoginRoots', 'relative');
    await click('#saveRestrictedLogin');
    expect(root.querySelector<HTMLTextAreaElement>('#restrictedLoginRoots')!.value).toBe('relative');
  });

  it('is removed after a confirmation', async () => {
    const { root, remove, open, click } = await setup({ Enabled: true, Level: 'Read', RestoreRoots: [] });
    open.mockImplementationOnce((_component, options) => options.closed(false));
    await click('#removeRestrictedLogin');
    expect(remove).not.toHaveBeenCalled();
    await click('#removeRestrictedLogin');
    expect(remove).toHaveBeenCalledOnce();
    expect(root.querySelector('#removeRestrictedLogin')).toBeNull();
  });
});
