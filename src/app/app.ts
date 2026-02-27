import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Data } from './servicios/data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  pokemons: any[] = [];

  constructor(private dataService: Data) {}

  ngOnInit(): void {
    this.dataService.getPokemons().subscribe(response => {
      this.pokemons = response.results;
    });
  }

  getPokemonId(url: string): number {
    const parts = url.split('/');
    return Number(parts[parts.length - 2]);
  }
}