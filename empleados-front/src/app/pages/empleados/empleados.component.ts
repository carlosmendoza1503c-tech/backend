import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmpleadosService } from '../../services/empleados/empleados';
import { Empleado } from '../../models/empleados/empleados-lista.model';

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], // <-- Se cambia FormsModule por ReactiveFormsModule
  templateUrl: './empleados.component.html',
  styleUrl: './empleados.component.css',
})
export class EmpleadosComponent implements OnInit {
  private fb = inject(FormBuilder);

  // Formulario Reactivo con sus validaciones correspondientes
  empleadoForm: FormGroup = this.fb.group({
    _id: [null],
    name: ['', [Validators.required, Validators.minLength(3)]],
    position: ['', [Validators.required]],
    office: ['', [Validators.required]],
    salary: [0, [Validators.required, Validators.min(1)]],
  });

  constructor(
    public empleadosService: EmpleadosService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.obtenerEmpleados();
  }

  obtenerEmpleados() {
    this.empleadosService.getEmpleados().subscribe({
      next: (res: any) => {
        if (res && res.data && Array.isArray(res.data)) {
          this.empleadosService.empleados = res.data;
        } else if (Array.isArray(res)) {
          this.empleadosService.empleados = res;
        } else {
          this.empleadosService.empleados = [];
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al obtener empleados:', err);
        this.empleadosService.empleados = [];
        this.cdr.detectChanges();
      },
    });
  }

  guardarEmpleado() {
    // Si el formulario es inválido, marca todos los campos como "touched" para mostrar errores
    if (this.empleadoForm.invalid) {
      this.empleadoForm.markAllAsTouched();
      return;
    }

    const payload = { ...this.empleadoForm.value };

    if (payload._id) {
      // Editar
      this.empleadosService.updateEmpleado(payload).subscribe({
        next: () => {
          this.obtenerEmpleados();
          this.limpiarFormulario();
        },
        error: (err) => console.error('Error al actualizar:', err),
      });
    } else {
      // Crear
      delete payload._id;

      this.empleadosService.createEmpleado(payload).subscribe({
        next: () => {
          this.obtenerEmpleados();
          this.limpiarFormulario();
        },
        error: (err) => console.error('Error al crear:', err),
      });
    }
  }

  editarEmpleado(empleado: Empleado) {
    // Rellena el Formulario Reactivo con los datos del empleado a editar
    this.empleadoForm.patchValue({
      _id: empleado._id,
      name: empleado.name,
      position: empleado.position,
      office: empleado.office,
      salary: empleado.salary,
    });
    this.cdr.detectChanges();
  }

  eliminarEmpleado(id?: string) {
    if (id && confirm('¿Seguro que deseas eliminar este empleado?')) {
      this.empleadosService.deleteEmpleado(id).subscribe({
        next: () => this.obtenerEmpleados(),
        error: (err) => console.error('Error al eliminar:', err),
      });
    }
  }

  limpiarFormulario() {
    this.empleadoForm.reset({
      _id: null,
      name: '',
      position: '',
      office: '',
      salary: 0,
    });
    this.cdr.detectChanges();
  }
}
