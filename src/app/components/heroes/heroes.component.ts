import { Component } from '@angular/core';
import { Hero } from './hero';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { heroes } from './mock-heroes';
import { HeroDetailComponent } from '../hero-detail/hero-detail.component';
import { HeroService } from '../../services/hero.service';
import { MessageService } from '../../services/message.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-heroes',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './heroes.component.html',
  styleUrl: './heroes.component.scss',
})
export class HeroesComponent {
  Heroes: Hero[] = [];
  constructor(private heroService: HeroService , private messageService : MessageService) {}
  
  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    console.log("test");
    
    this.heroService.getHeroes().subscribe((Heroes) => {
      this.Heroes = Heroes
      console.log(this.Heroes);
    });
  }
 
}
