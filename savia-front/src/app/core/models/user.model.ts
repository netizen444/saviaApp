import { ProfileModel } from './profileModel.model';
import { Role } from './role.model'; // Asegúrate de importar la interfaz Role

export interface User {
  id: number;
  name: string;
  last_name?: string; // Propiedad opcional
  email: string;
  password?: string; // Propiedad opcional
  roles: Role[]; // Array de roles
  profile: ProfileModel;
  created_at?: string;
  updated_at?: string;
}
