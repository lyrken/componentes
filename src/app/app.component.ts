import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Componente } from './interfaces/interfaces';
import { DataService } from './services/data';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
componentes!: Observable<Componente[]>;

 ngOnInit() {
    this.componentes = this.DataService.getMenuOpts();
  }
  constructor(private DataService: DataService) {

  }

  initializeApp() {
    this.componentes = this.DataService.getMenuOpts();

  }
}
