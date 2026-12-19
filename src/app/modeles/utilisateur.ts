export type Role = 'etudiant' | 'organisateur';

export interface Utilisateur {
  email: string;
  nom: string;
  role: Role;
  motDePasse: string;
}