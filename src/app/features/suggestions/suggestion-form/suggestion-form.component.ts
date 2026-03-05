import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent implements OnInit {

  categories = ['Technologie', 'Education', 'Santé', 'Environnement', 'Autre'];
  today = new Date().toISOString().split('T')[0];
  form: FormGroup;
  isEditMode = false;
  id!: number;

  constructor(
    private fb: FormBuilder,
    private suggestionService: SuggestionService,
    private router: Router,
    private route: ActivatedRoute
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

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.params['id']);
    if (this.id) {
      this.isEditMode = true;
      this.suggestionService.getSuggestionById(this.id).subscribe(data => {
        this.form.patchValue(data);
      });
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      const suggestion = {
        id: this.id || 0,
        titre: this.form.value.titre,
        description: this.form.value.description,
        categorie: this.form.value.categorie,
        date: this.today,
        status: 'en attente',
        nbLikes: 0
      };

      if (this.isEditMode) {
        this.suggestionService.updateSuggestion(this.id, suggestion).subscribe(() => {
          this.router.navigate(['/suggestions']);
        });
      } else {
        this.suggestionService.addSuggestion(suggestion).subscribe(() => {
          this.router.navigate(['/suggestions']);
        });
      }
    }
  }
}