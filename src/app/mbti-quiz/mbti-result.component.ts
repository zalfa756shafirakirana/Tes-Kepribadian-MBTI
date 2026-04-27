import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MbtiService } from '../services/mbti.service';
import { MBTIResult, SavedMBTIResult } from '../models/mbti.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-mbti-result',
  templateUrl: './mbti-result.component.html',
  styleUrls: ['./mbti-result.component.scss'],
  standalone: false
})
export class MbtiResultComponent implements OnInit {
  result$: Observable<MBTIResult | undefined>;
  savedResults: SavedMBTIResult[] = [];

  constructor(private mbtiService: MbtiService, private router: Router) {
    this.result$ = this.mbtiService.quizState$.pipe(
      map(state => state.result)
    );
  }

  ngOnInit(): void {
    this.loadSavedResults();
  }

  retakeQuiz(): void {
    this.mbtiService.resetQuiz();
    this.router.navigate(['/mbti/quiz']);
  }

  shareResult(): void {
    this.result$.subscribe(result => {
      if (result) {
        const text = `Saya adalah tipe kepribadian ${result.type} - ${result.title}! Ayo coba tes kepribadian MBTI ini juga!`;
        if (navigator.share) {
          navigator.share({
            title: 'MBTI Personality Test',
            text: text,
            url: window.location.href
          }).catch(err => console.log(err));
        } else {
          // Fallback: copy to clipboard
          navigator.clipboard.writeText(text);
          alert('Text copied to clipboard!');
        }
      }
    });
  }

  goHome(): void {
    this.mbtiService.resetQuiz();
    this.router.navigate(['/home']);
  }

  deleteSavedResult(id: string): void {
    this.mbtiService.deleteSavedResult(id);
    this.loadSavedResults();
  }

  clearAllSavedResults(): void {
    this.mbtiService.clearSavedResults();
    this.loadSavedResults();
  }

  formatSavedDate(value: string): string {
    return new Date(value).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  private loadSavedResults(): void {
    this.savedResults = this.mbtiService.getSavedResults();
  }
}
