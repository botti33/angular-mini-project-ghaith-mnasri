import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function placesDisponiblesValidator(max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const nb = Number(control.value);
    if (isNaN(nb) || nb < 1) return null;
    return nb <= max ? null : { placesIndisponibles: true };
  };
}