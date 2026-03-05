import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-list',
  templateUrl: './suggestion-list.component.html',
  styleUrl: './suggestion-list.component.css'
})
export class SuggestionListComponent implements OnInit {
  suggestions: Suggestion[] = [];

  constructor(
    private suggestionService: SuggestionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSuggestions();
  }

  loadSuggestions(): void {
    this.suggestionService.getSuggestionsList().subscribe(data => {
      this.suggestions = data;
    });
  }

  deleteSuggestion(id: number): void {
    this.suggestionService.deleteSuggestion(id).subscribe(() => {
      this.loadSuggestions();
    });
  }

  likesSuggestion(suggestion: Suggestion): void {
    const updatedLikes = suggestion.nbLikes + 1;
    this.suggestionService.updateLikes(suggestion.id, updatedLikes).subscribe(() => {
      suggestion.nbLikes = updatedLikes;
    });
  }
}