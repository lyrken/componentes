import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { ComponentsModule } from 'src/app/components/components-module';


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
  componentes: Componente[] = [
    {
      icon: 'american-football-outline',
      name: 'Action Sheet',
      redirectTo: '/action-sheet'
    },
    {
      icon: 'logo-apple-appstore',
      name: 'Alert',
      redirectTo: '/alert'
    },
    {
      icon: 'navigate-outline',
      name: "Input",
      redirectTo: "/input",
    },
    {
      icon: 'beaker-outline',
      name: "Avatar",
      redirectTo: "/avatar",
    }



  ];

  constructor(private menuCtrl : MenuController) { }

  ngOnInit() {
  }
  mostrarMenu(){
    this.menuCtrl.open('first');
  }

}
