import { Injectable } from '@angular/core';
import { Suggestion } from '../../models/suggestion';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {

  private suggestions: Suggestion[] = [
    {
      id: 1,
      titre: 'Exemple',
      description: 'Ceci est une description exemple suffisamment longue.',
      categorie: 'Technologie',
      date: '2024-01-01',
      status: 'en attente',
      nbLikes: 0
    }
  ];

  getSuggestions(): Suggestion[] {
    return this.suggestions;
  }

  addSuggestion(suggestion: Suggestion): void {
    const newId = this.suggestions.length > 0
      ? Math.max(...this.suggestions.map(s => s.id)) + 1
      : 1;
    suggestion.id = newId;
    this.suggestions.push(suggestion);
  }
}