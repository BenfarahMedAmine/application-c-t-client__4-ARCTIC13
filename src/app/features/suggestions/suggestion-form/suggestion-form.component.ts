import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SuggestionService } from '../suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent {

  categories = ['Technologie', 'Education', 'Santé', 'Environnement', 'Autre'];

  today = new Date().toISOString().split('T')[0];

  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private suggestionService: SuggestionService,
    private router: Router
  ) {
    this.form = this.fb.group({
      titre: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[A-Z][a-zA-Z]*$')
      ]],
      description: ['', [
        Validators.required,
        Validators.minLength(30)
      ]],
      categorie: ['', Validators.required],
      date: [{ value: this.today, disabled: true }],
      status: [{ value: 'en attente', disabled: true }]
    });
  }

  onSubmit(): void {
    if (this.form.valid) {
      const newSuggestion = {
        id: 0,
        titre: this.form.value.titre,
        description: this.form.value.description,
        categorie: this.form.value.categorie,
        date: this.today,
        status: 'en attente',
        nbLikes: 0
      };
      this.suggestionService.addSuggestion(newSuggestion);
      this.router.navigate(['/suggestions']);
    }
  }
}