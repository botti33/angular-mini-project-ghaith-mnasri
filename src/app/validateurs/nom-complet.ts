import { AbstractControl, ValidationErrors } from '@angular/forms';

export function nomCompletValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const mots = String(control.value).trim().split(/\s+/);
  return mots.length >= 2 ? null : { nomComplet: true };
}