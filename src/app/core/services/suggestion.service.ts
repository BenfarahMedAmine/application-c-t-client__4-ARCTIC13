import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Suggestion } from '../../models/suggestion';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {

  suggestionUrl = 'http://localhost:3000/suggestions';

  constructor(private http: HttpClient) {}

  private mapToFrench(item: any): Suggestion {
    return {
      id: item.id,
      titre: item.title,
      description: item.description,
      categorie: item.category,
      date: item.date,
      status: item.status,
      nbLikes: item.nbLikes
    };
  }

  private mapToEnglish(s: Suggestion): any {
    return {
      title: s.titre,
      description: s.description,
      category: s.categorie,
      date: s.date,
      status: s.status,
      nbLikes: s.nbLikes
    };
  }

  getSuggestionsList(): Observable<Suggestion[]> {
    return this.http.get<any[]>(this.suggestionUrl).pipe(
      map(items => items.map(item => this.mapToFrench(item)))
    );
  }

  getSuggestionById(id: number): Observable<Suggestion> {
    return this.http.get<any>(`${this.suggestionUrl}/${id}`).pipe(
      map(item => this.mapToFrench(item))
    );
  }

  addSuggestion(suggestion: Suggestion): Observable<Suggestion> {
    return this.http.post<Suggestion>(this.suggestionUrl, this.mapToEnglish(suggestion));
  }

  updateSuggestion(id: number, suggestion: Suggestion): Observable<Suggestion> {
    return this.http.put<Suggestion>(`${this.suggestionUrl}/${id}`, this.mapToEnglish(suggestion));
  }

  deleteSuggestion(id: number): Observable<any> {
    return this.http.delete(`${this.suggestionUrl}/${id}`);
  }

  updateLikes(id: number, nbLikes: number): Observable<any> {
    return this.http.put(`${this.suggestionUrl}/${id}`, { nbLikes });
  }
}