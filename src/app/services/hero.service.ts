import { Injectable } from '@angular/core';
import { heroes } from '../components/heroes/mock-heroes';
import { Hero } from '../components/heroes/hero';
import { Observable, of } from 'rxjs';
import { MessageService } from './message.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class HeroService {



  
  constructor(private messageService: MessageService,private http:HttpClient) {}
  getHeroes(): Observable<Hero[]> {
    const Heroes = of(heroes);
    this.messageService.add('HeroService: fetched Heroes');
    return Heroes;
  }
   getHeroById(id: number): Observable<Hero | undefined> {
    const hero = heroes.find((h) => h.id === id);
    return of(hero);
  }
  private log(message: string) {
  this.messageService.add(`HeroService: ${message}`);}
}
