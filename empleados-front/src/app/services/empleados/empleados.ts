import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Empleado } from '../../models/empleados/empleados-lista.model';

@Injectable({
  providedIn: 'root',
})
export class EmpleadosService {
  readonly URL_API = 'http://localhost:4000/api/empleados';
  selectedEmpleado: Empleado;
  empleados: Empleado[] = [];

  constructor(private http: HttpClient) {
    this.selectedEmpleado = {
      name: '',
      position: '',
      office: '',
      salary: 0,
    };
  }

  getEmpleados(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.URL_API);
  }

  createEmpleado(empleado: Empleado): Observable<any> {
    return this.http.post(this.URL_API, empleado);
  }

  updateEmpleado(empleado: Empleado): Observable<any> {
    return this.http.put(`${this.URL_API}/${empleado._id}`, empleado);
  }

  deleteEmpleado(_id: string): Observable<any> {
    return this.http.delete(`${this.URL_API}/${_id}`);
  }
}
