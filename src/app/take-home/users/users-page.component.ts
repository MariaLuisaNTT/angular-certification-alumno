import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { UserRole } from './user.model';
import { UsersStore } from './users.store';

@Component({
  selector: 'app-users-page',
  imports: [ReactiveFormsModule],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersPageComponent {
  private readonly store = inject(UsersStore);
  private readonly fb = inject(FormBuilder);

  readonly users = this.store.users;
  readonly total = this.store.total;

  // Roles disponibles para generar las opciones del select
  readonly roles: readonly UserRole[] = ['Admin', 'Editor', 'Viewer'];

  // Id del usuario en edición, "null" si estamos creando uno nuevo
  readonly editingId = signal<number | null>(null);
  // Derivado de "editingId": true si estamos editando
  readonly isEditing = computed(() => this.editingId() !== null);

  // Formulario con controles no-nulos (siempre string, valor por defecto '')
  readonly form = this.fb.nonNullable.group({
    name: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(3)]),
    email: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.email,
      (control: AbstractControl) => this.emailUniqueValidator(control),
    ]),
    role: this.fb.nonNullable.control<UserRole | ''>('', [Validators.required]),
  });

  startEdit(id: number): void {
    const user = this.users().find((candidate) => candidate.id === id);
    if (!user) {
      return;
    }

    // Guardamos qué usuario se edita para que "submit()" actualice en vez de crear
    this.editingId.set(id);
    // "setValue" sustituye todos los campos por los datos del usuario
    this.form.setValue({ name: user.name, email: user.email, role: user.role });
  }

  // Vuelve al modo alta y limpia el formulario
  cancelEdit(): void {
    this.editingId.set(null);
    // Pasamos valores por defecto para limpiar también "touched/dirty"
    this.form.reset({ name: '', email: '', role: '' });
  }

  // Gestiona el envío del formulario, tanto para alta como para edición
  submit(): void {
    if (this.form.invalid) {
      // Muestra los errores de validación aunque el usuario no haya tocado los campos
      this.form.markAllAsTouched();
      return;
    }

    // "getRawValue()" devuelve todos los controles ya tipados como string
    const value = this.form.getRawValue();
    // Recortamos espacios y casteamos "role" porque el formulario ya es válido
    const draft = { name: value.name.trim(), email: value.email.trim(), role: value.role as UserRole };

    // Leemos el id una sola vez para decidir si es alta o edición
    const id = this.editingId();
    if (id !== null) {
      // Edición: el store decide cómo actualizar el usuario
      this.store.updateUser(id, draft);
    } else {
      // Alta: el store decide cómo crear el usuario
      this.store.addUser(draft);
    }

    // Reseteamos el formulario y salimos del modo edición
    this.cancelEdit();
  }

  // Valida que el email no esté ya usado por otro usuario
  private emailUniqueValidator(control: AbstractControl): ValidationErrors | null {
    // Normalizamos igual que al guardar, para no duplicar por mayúsculas o espacios
    const email = (control.value ?? '').trim().toLowerCase();
    // Si está vacío, "Validators.required" ya se encarga del error
    if (!email) {
      return null;
    }

    // Id del usuario en edición (o "null" en modo alta)
    const editingId = this.editingId();
    // Es duplicado si otro usuario (no el que editamos) ya tiene ese email
    const isDuplicate = this.users().some(
      (user) => user.email.toLowerCase() === email && user.id !== editingId,
    );

    // Devolvemos el error "emailTaken" o "null" si no hay duplicado
    return isDuplicate ? { emailTaken: true } : null;
  }

  remove(id: number): void {
    // Buscamos el usuario para mostrar su nombre en la confirmación
    const user = this.users().find((candidate) => candidate.id === id);
    if (!user) {
      return;
    }

    // "confirm()" es el diálogo nativo del navegador
    if (!confirm(`¿Eliminar al usuario "${user.name}"?`)) {
      return;
    }

    // El store se encarga de eliminar el usuario
    this.store.removeUser(id);
    if (this.editingId() === id) {
      this.cancelEdit();
    }
  }
}
