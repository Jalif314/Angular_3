import { Component,Input} from '@angular/core';

@Component({
  selector: 'app-noticias',
  imports: [],
  templateUrl: './noticias.html',
  styleUrl: './noticias.css'
})
export class Noticias {
   @Input() titulo: String ="";
   @Input() desc: String ="";
   @Input() img: String ="";
   @Input() fecha: String ="";
}
 
