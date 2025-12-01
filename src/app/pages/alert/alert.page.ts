import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.page.html',
  styleUrls: ['./alert.page.scss'],
  standalone: false,
})
export class AlertPage implements OnInit {

  constructor(private alertCtrl: AlertController) { }

  ngOnInit() {
  }
 async presentAlert() { 
    const alert = await this.alertCtrl.create({ 
      backdropDismiss: false, 
      header: 'Alert', 
      subHeader: 'Important message', 
      message: 'This is an alert!', 
      buttons: ['OK'] 
    }); 
    await alert.present(); 
  } 
  async presentAlertMultilpeButton() { 
    const alert = await this.alertCtrl.create({ 
      backdropDismiss: false, 
      header: 'Alerta', 
      subHeader: 'Mensajes importantes', 
      message: 'Esto es una alerta!', 
      buttons: [
         { 
          text: 'Aceptar!', 
          handler: () => { 
            console.log('Click en OK!') 
          } 
        }, 
        'Cancelar', 
        'Abrir modal',
         'Eliminar'] 
    }); 
    await alert.present(); 
  }; 
  
}
