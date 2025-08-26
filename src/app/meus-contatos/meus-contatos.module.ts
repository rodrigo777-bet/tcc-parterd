import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { MeusContatosPageRoutingModule } from './meus-contatos-routing.module';
import { MeusContatosPage } from './meus-contatos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MeusContatosPageRoutingModule,
    MeusContatosPage // O componente 'standalone' é importado aqui
  ]
})
export class MeusContatosPageModule {}
