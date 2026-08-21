import { Empleado } from './empleados-lista.model';

export interface RespuestaApi {
  status: string;
  data: Empleado[];
}
