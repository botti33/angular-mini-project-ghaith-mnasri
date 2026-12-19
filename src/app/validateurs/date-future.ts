import { AbstractControl, ValidationErrors } from '@angular/forms';

export function dateFutureValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const date = new Date(control.value);
  const maintenant = new Date();
  return date > maintenant ? null : { dateFuture: true };
}