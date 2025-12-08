import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { Observable } from 'rxjs';
import { ComponentsModule } from 'src/app/components/components-module';
import { DataService } from 'src/app/services/data';

// Define the Componente interface
interface Componente {
  icon: string;
  name: string;
  redirectTo: string;
}
@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: false,
})
export class InicioPage implements OnInit {
  componentes!: Observable<Componente[]>;

  constructor(private menuCtrl : MenuController,
    private DataService: DataService ) { }

  ngOnInit() {
    this.componentes = this.DataService.getMenuOpts();
  }
  mostrarMenu(){
    this.menuCtrl.open('first');
  }

}
