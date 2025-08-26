import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-meus-contatos',
  templateUrl: './meus-contatos.page.html',
  styleUrls: ['./meus-contatos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class MeusContatosPage implements OnInit {
  hasContacts: boolean = false;
  isAdding: boolean = false;
  isEditing: boolean = false;

  constructor() { }

  ngOnInit() {}
}
