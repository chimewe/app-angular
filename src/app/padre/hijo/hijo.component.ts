import { Component } from '@angular/core';

@Component({
  selector: 'app-hijo',
  imports: [],
  templateUrl: './hijo.component.html',
  styleUrl: './hijo.component.css'
})
export class HijoComponent {
  mensaje: string = 'Mensaje desde el componente hijo';

  cambiarMensaje(nuevoMensaje: string){
    this.mensaje = nuevoMensaje;
  }
  
  /*
  // !: operador non-null assertion
  // Le estamos diciendo a typescript que confie que esta propiedad va a ser inicializada posteriormente
  //@Input() mensaje!: string;

  @Output() notificarPadre = new EventEmitter<string>();

  enviarMensaje(){
    // Emitir el evento con un mensaje(se emite una cadena string)
    this.notificarPadre.emit('Mensaje desde el componente hijo al padre');
  }
    */
}
