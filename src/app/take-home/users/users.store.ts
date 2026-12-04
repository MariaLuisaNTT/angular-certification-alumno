import { Injectable, computed, signal } from '@angular/core';
import { INITIAL_USERS } from './users.seed';
import { User, UserDraft } from './user.model';
@Injectable({ providedIn: 'root' })
export class UsersStore {
  private readonly usersState = signal<User[]>([...INITIAL_USERS]);

  readonly users = this.usersState.asReadonly();
  readonly total = computed(() => this.usersState().length);

  // Contador para generar ids nuevos, empezando por encima del id más alto existente
  private nextId = Math.max(0, ...INITIAL_USERS.map((user) => user.id)) + 1;

  addUser(draft: UserDraft): User {
    // Usamos el id actual y lo incrementamos para el siguiente alta
    const user: User = { id: this.nextId++, ...draft };
    // Creamos un array nuevo en vez de modificar el existente (así Angular detecta el cambio)
    this.usersState.update((users) => [...users, user]);
    return user;
  }

  // Actualiza un usuario por id. Devuelve true/false según si lo encontró
  updateUser(id: number, draft: UserDraft): boolean {
    // Guardamos aquí si se ha encontrado y actualizado el usuario
    let updated = false;
    this.usersState.update((users) =>
      // "map" genera un array nuevo, manteniendo la inmutabilidad
      users.map((user) => {
        // Si no es el usuario buscado, lo dejamos igual
        if (user.id !== id) {
          return user;
        }
        // Marcamos que sí lo hemos encontrado
        updated = true;
        // Mezclamos los datos nuevos sin perder el id original
        return { ...user, ...draft };
      }),
    );
    // Devolvemos el resultado ya fuera del "update"
    return updated;
  }

  // Elimina un usuario por id. Devuelve true/false según si existía
  removeUser(id: number): boolean {
    // Guardamos aquí si se ha eliminado algo
    let removed = false;
    this.usersState.update((users) => {
      // "filter" genera un array nuevo sin el usuario indicado
      const next = users.filter((user) => user.id !== id);
      // Si las longitudes no coinciden, es que se ha eliminado un usuario
      removed = next.length !== users.length;
      return next;
    });
    return removed;
  }
}
