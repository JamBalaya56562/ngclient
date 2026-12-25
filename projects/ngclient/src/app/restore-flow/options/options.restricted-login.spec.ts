import { CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { FormField } from '@angular/forms/signals';
import { provideRouter, RouterLink } from '@angular/router';
import { ShipDialogService } from '@ship-ui/core/ship-dialog';
import { describe, expect, it, vi } from 'vitest';
import { LoginAccessState } from '../../core/states/login-access.state';
import { SysinfoState } from '../../core/states/sysinfo.state';
import { RestoreFlowState } from '../restore-flow.state';
import OptionsComponent, { createRestoreOptionsForm } from './options.component';

describe('Restore options for the restricted login', () => {
  async function setup(restoreRoots: string[], extendedDataType: string | null = null, isFull = false) {
    const optionsForm = createRestoreOptionsForm();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: RestoreFlowState,
          useFactory: () => ({
            optionsForm,
            optionsFormSignal: toSignal(optionsForm.valueChanges),
            isSubmitting: signal(false),
            extendedDataType: signal(extendedDataType),
            advancedOptions: signal([]),
            secondaryDestinations: signal([]),
            canRegisterRestoredItems: signal(false),
            backup: signal(null),
          }),
        },
        {
          provide: SysinfoState,
          useValue: {
            systemInfo: signal({ DirectorySeparator: '/' }),
            hasRestoreOptions: signal(true),
            hasRestoreDownload: signal(true),
            restoreDestinationProviderModules: signal([]),
            storageRestoreModules: signal([{ Key: 'file' }]),
          },
        },
        { provide: LoginAccessState, useValue: { isFull: signal(isFull), restoreRoots: signal(restoreRoots) } },
        { provide: ShipDialogService, useValue: { open: vi.fn() } },
      ],
    });
    TestBed.overrideComponent(OptionsComponent, {
      set: {
        imports: [NgTemplateOutlet, ReactiveFormsModule, FormField, RouterLink],
        schemas: [CUSTOM_ELEMENTS_SCHEMA],
      },
    });
    const fixture = TestBed.createComponent(OptionsComponent);
    const root = fixture.nativeElement as HTMLElement;
    const choose = async (value: string) => {
      optionsForm.controls.restoreFrom.setValue(value as 'original');
      fixture.detectChanges();
      await fixture.whenStable();
    };
    fixture.detectChanges();
    await fixture.whenStable();
    const radio = (value: string) => root.querySelector<HTMLInputElement>(`input[type=radio][value="${value}"]`);
    const submit = () => root.querySelector<HTMLButtonElement>('button[type=submit]')!;
    return { root, optionsForm, choose, radio, submit };
  }

  it('starts from the first folder the login can restore to, without a folder browser', async () => {
    const { root, optionsForm, choose, radio } = await setup(['/restore', '/other']);
    expect(root.querySelector('app-options-list')).toBeNull();
    expect(radio('storage')).toBeNull();
    expect(radio('download')).not.toBeNull();
    await choose('pickLocation');
    expect(root.querySelector('app-file-tree')).toBeNull();
    expect(optionsForm.value.restoreFromPath).toBe('/restore');
    expect(root.querySelector('.restore-roots')?.textContent).toContain('/other');

    // The folder is sent with the restore, so it must not stay behind for the original location
    await choose('original');
    expect(optionsForm.value.restoreFromPath).toBe('');
  });

  it('only restores to the original location without a folder', async () => {
    const { radio, submit } = await setup([]);
    expect(radio('original')).not.toBeNull();
    expect(radio('pickLocation')).toBeNull();
    expect(submit().disabled).toBe(false);
  });

  it('does not offer the targets that need the full login', async () => {
    const { root, radio, submit } = await setup([], 'o365');
    expect(radio('same-custom')).toBeNull();
    expect(root.textContent).toContain('This login has no folder it can restore to.');
    expect(submit().disabled).toBe(true);
  });

  it('keeps the folder browser and the advanced options for the full login', async () => {
    const { root, radio } = await setup([], null, true);
    expect(root.querySelector('app-file-tree')).not.toBeNull();
    expect(root.querySelector('app-options-list')).not.toBeNull();
    expect(radio('storage')).not.toBeNull();
    expect(radio('pickLocation')).not.toBeNull();
  });
});
