import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { ShipButton } from '@ship-ui/core/ship-button';
import { ShipDialogService } from '@ship-ui/core/ship-dialog';
import { ShipFormField } from '@ship-ui/core/ship-form-field';
import { ShipRadio } from '@ship-ui/core/ship-radio';
import { defer, finalize } from 'rxjs';
import { ConfirmDialogComponent } from '../../core/components/confirm-dialog/confirm-dialog.component';
import { DuplicatiServer, RestrictedLoginDto, RestrictedLoginLevel } from '../../core/openapi';
import { parseRestoreRoots } from '../mcp-tokens/mcp-token-settings';

type RestrictedLoginForm = {
  level: RestrictedLoginLevel;
  password: string;
  confirmPassword: string;
  /** The folders the login can restore into, one per line */
  restoreRoots: string;
};

function toForm(login: RestrictedLoginDto | null | undefined): RestrictedLoginForm {
  return {
    level: login?.Level ?? 'Restore',
    password: '',
    confirmPassword: '',
    restoreRoots: (login?.RestoreRoots ?? []).join('\n'),
  };
}

/** Turns the restricted login on, changes it and removes it */
@Component({
  selector: 'app-restricted-login',
  imports: [FormField, ShipButton, ShipFormField, ShipRadio],
  templateUrl: './restricted-login.component.html',
  styleUrl: './restricted-login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RestrictedLoginComponent {
  #dupServer = inject(DuplicatiServer);
  #dialog = inject(ShipDialogService);

  isLoaded = signal(false);
  isEnabled = signal(false);
  isSaving = signal(false);
  isRemoving = signal(false);
  form = signal(toForm(null));
  fields = form(this.form);

  passwordsDiffer = computed(() => this.form().password !== this.form().confirmPassword);
  // Without a password the one that is set is kept, and there is none before the login is turned on
  canSave = computed(
    () =>
      this.isLoaded() &&
      !this.isSaving() &&
      !this.isRemoving() &&
      !this.passwordsDiffer() &&
      (this.isEnabled() || this.form().password.trim() !== '')
  );

  ngOnInit() {
    defer(() => this.#dupServer.getApiV2RestrictedLogin()).subscribe({
      next: (res) => this.#show(res.Data),
      // The HTTP interceptor reports the error
      error: () => {},
    });
  }

  #show(login: RestrictedLoginDto | null | undefined) {
    this.isEnabled.set(login?.Enabled ?? false);
    this.form.set(toForm(login));
    this.isLoaded.set(true);
  }

  save() {
    if (!this.canSave()) return;

    const { level, password, restoreRoots } = this.form();
    this.isSaving.set(true);
    defer(() =>
      this.#dupServer.putApiV2RestrictedLogin({
        body: {
          Password: password.trim() === '' ? null : password,
          Level: level,
          // The folders are refused for a login that can not restore
          RestoreRoots: level === 'Restore' ? parseRestoreRoots(restoreRoots) : [],
        },
      })
    )
      .pipe(finalize(() => this.isSaving.set(false)))
      .subscribe({
        next: (res) => this.#show(res.Data),
        // The form keeps what was entered, for a correction
        error: () => {},
      });
  }

  remove() {
    if (this.isSaving() || this.isRemoving()) return;

    this.#dialog.open(ConfirmDialogComponent, {
      data: {
        title: $localize`Remove restricted login`,
        message: $localize`Remove the restricted login? Everyone who uses it is logged out.`,
        confirmText: $localize`Remove`,
        cancelText: $localize`Cancel`,
      },
      closed: (res) => {
        if (!res) return;

        this.isRemoving.set(true);
        defer(() => this.#dupServer.deleteApiV2RestrictedLogin())
          .pipe(finalize(() => this.isRemoving.set(false)))
          .subscribe({
            next: () => this.#show(null),
            error: () => {},
          });
      },
    });
  }
}
