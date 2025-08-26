import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-adicionar',
  templateUrl: './adicionar.page.html',
  styleUrls: ['./adicionar.page.scss'],
  standalone: true, // Certifique-se de que esta linha está aqui
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AdicionarPage implements OnInit {
  constructor() {}
  ngOnInit() {}
}
