import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { expect, it, vi } from 'vitest';
import { StatusBarState } from '../core/components/status-bar/status-bar.state';
import { DuplicatiServer, NotificationDto } from '../core/openapi';
import { ServerStateService } from '../core/services/server-state.service';
import { ServerStatusWebSocketService } from '../core/services/server-status-websocket.service';
import { LoginAccessState } from '../core/states/login-access.state';
import { SysinfoState } from '../core/states/sysinfo.state';
import { NotificationsState } from './notifications.state';

it('only hides notifications in the window of the restricted login', () => {
  const pushed = signal<NotificationDto[]>([{ ID: 1 }, { ID: 2 }, { ID: 3 }] as NotificationDto[]);
  const remove = vi.fn(() => of({}));
  TestBed.configureTestingModule({
    providers: [
      { provide: DuplicatiServer, useValue: { deleteApiV1NotificationById: remove, deleteApiV1Notifications: remove } },
      { provide: StatusBarState, useValue: { serverState: signal(null) } },
      { provide: ServerStateService, useValue: { isConnectionMethodSet: signal(false) } },
      { provide: SysinfoState, useValue: {} },
      { provide: ServerStatusWebSocketService, useValue: { subscribe: vi.fn(), notificationState: pushed } },
      { provide: LoginAccessState, useValue: { isFull: signal(false) } },
    ],
  });
  const state = TestBed.inject(NotificationsState);
  const ids = () => state.notifications().map((x) => x.ID);
  TestBed.tick();

  state.deleteNotification(1);
  expect(ids()).toEqual([1, 3]);
  // They stay hidden when the server sends the list again, and a new one is shown
  pushed.set([{ ID: 1 }, { ID: 2 }, { ID: 3 }, { ID: 4 }] as NotificationDto[]);
  TestBed.tick();
  expect(ids()).toEqual([1, 3, 4]);
  state.deleteNotification(1);
  expect(ids()).toEqual([1, 4]);
  state.deleteAllNotifications();
  expect(ids()).toEqual([]);
  expect(remove).not.toHaveBeenCalled();
});
