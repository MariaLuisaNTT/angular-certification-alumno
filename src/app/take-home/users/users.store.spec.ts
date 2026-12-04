import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { UsersStore } from './users.store';

describe('UsersStore', () => {
  let store: UsersStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    store = TestBed.inject(UsersStore);
  });

  it('expone los usuarios iniciales', () => {
    expect(store.users()).toHaveLength(3);
  });

  it('añade un usuario', () => {
    const user = store.addUser({ name: 'Nuevo Usuario', email: 'nuevo@example.com', role: 'Viewer' });

    expect(store.users()).toHaveLength(4);
    // "toContainEqual" compara por valor, no referencia
    expect(store.users()).toContainEqual(user);
    expect(user.id).not.toBe(0);
  });

  it('actualiza un usuario existente', () => {
    const updated = store.updateUser(1, { name: 'Rafa Editado', email: 'rafa.editado@example.com', role: 'Editor' });

    // "updateUser" debe devolver "true" cuando el id existe
    expect(updated).toBe(true);
    const user = store.users().find((candidate) => candidate.id === 1);
    expect(user).toEqual({ id: 1, name: 'Rafa Editado', email: 'rafa.editado@example.com', role: 'Editor' });
  });

  it('elimina un usuario', () => {
    const removed = store.removeUser(2);

    expect(removed).toBe(true);
    expect(store.users()).toHaveLength(2);
    expect(store.users().some((user) => user.id === 2)).toBe(false);
  });
});
