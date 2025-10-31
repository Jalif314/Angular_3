import { Component } from '@angular/core';
import { Noticias } from "../noticias/noticias";
import { CommonModule } from  '@angular/common';
import { Footer } from "../footer/footer";
import { Carousel } from "../carousel/carousel";
 

 


@Component({
  selector: 'app-inicio',
  imports: [Noticias, CommonModule, Footer, Carousel],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {
noticias =[
  {  titulo :'CHARLA SOBRE INTELIGENCIA ARTIFICIAL',
     desc:'Se realizará una charla en donde docentes y especialistas en el campo hablarán de los aspectos fundamentales y el futuro de esta nueva tecnología; la charla se realizará en el auditorio.',
     img:'conferencia.jpg',
    fecha:'17/12/12'
},

  {
      titulo: 'CONVOCATORIA A ALUMNOS PARA PASANTIAS EN EMPRESAS',
      desc: 'Se realizará una charla en donde docentes y especialistas en el campo hablarán de los aspectos fundamentales y el futuro de esta nueva tecnología; la charla se realizará en el auditorio.',
      img: 'pasantia.jpg',
      fecha: '16/10/2025'
    },


     {
      titulo: 'IMPORTANTE:NUEVA MATERIA',
      desc: 'A partir del año que viene, los alumnos de Análisis en Sistemas tendrán como nueva materia Programación en Videojuegos, en donde se enseñará cómo diseñar y desarrollar con la ayuda de diferentes motores gráficos.',
      img: 'nuevo.jpg',
      fecha: '15/10/2025'
    }
];

}
