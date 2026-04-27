import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MbtiService } from '../services/mbti.service';
import { QuizState, MBTIQuestion, MBTIAnswerScale } from '../models/mbti.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-mbti-quiz',
  templateUrl: './mbti-quiz.component.html',
  styleUrls: ['./mbti-quiz.component.scss'],
  standalone: false
})
export class MbtiQuizComponent implements OnInit {
  quizState$: Observable<QuizState>;
  currentQuestion: MBTIQuestion | null = null;
  progressPercentage = 0;
  answerOptions: Array<{ value: MBTIAnswerScale; label: string; detail: string }> = [
    { value: 1, label: 'Sangat Condong A', detail: 'Sangat setuju dengan pernyataan A' },
    { value: 2, label: 'Condong A', detail: 'Lebih setuju dengan pernyataan A' },
    { value: 3, label: 'Netral', detail: 'Di tengah antara A dan B' },
    { value: 4, label: 'Condong B', detail: 'Lebih setuju dengan pernyataan B' },
    { value: 5, label: 'Sangat Condong B', detail: 'Sangat setuju dengan pernyataan B' }
  ];

  constructor(private mbtiService: MbtiService, private router: Router) {
    this.quizState$ = this.mbtiService.quizState$;
  }

  ngOnInit(): void {
    this.quizState$.subscribe(state => {
      if (state.currentQuestion < this.mbtiService.getQuestions().length) {
        this.currentQuestion = this.mbtiService.getQuestions()[state.currentQuestion];
        this.progressPercentage = this.mbtiService.getProgress();
      }

      if (state.isCompleted && state.result) {
        setTimeout(() => {
          this.router.navigate(['/mbti/result']);
        }, 500);
      }
    });
  }

  selectAnswer(answer: MBTIAnswerScale): void {
    this.mbtiService.recordAnswer(answer);
  }
}
