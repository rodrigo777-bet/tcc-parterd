import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-meu-dia',
  templateUrl: './meu-dia.page.html',
  styleUrls: ['./meu-dia.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class MeuDiaPage implements OnInit {
  hasItems: boolean = true; // MUDE AQUI: true para mostrar itens, false para mostrar a menina
  isAdding: boolean = false; // Mude para true para mostrar o formulário
  isEditing: boolean = false; // Mude para true para mostrar o formulário em modo edição

  constructor() { }

  ngOnInit() {
    // AQUI É ONDE VOCÊ FARIA A LÓGICA PARA VERIFICAR SE TEM ITENS
    // Por exemplo, uma chamada a um serviço ou verificação de dados locais.
    // Se this.hasItems for false, a menina aparecerá.
    // Se for true, a grade de itens aparecerá.
  }
}
