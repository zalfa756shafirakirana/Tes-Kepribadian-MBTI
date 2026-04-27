import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import {
  MBTIQuestion,
  MBTIScores,
  UserAnswer,
  QuizState,
  MBTIResult,
  SavedMBTIResult,
  MBTI_DESCRIPTIONS,
  MBTIAnswerScale
} from '../models/mbti.model';

@Injectable({
  providedIn: 'root'
})
export class MbtiService {
  private readonly storageKey = 'mbti_saved_results';

  private quizStateSubject = new BehaviorSubject<QuizState>({
    currentQuestion: 0,
    answers: [],
    scores: this.initializeScores(),
    isCompleted: false
  });

  public quizState$: Observable<QuizState> = this.quizStateSubject.asObservable();

  private questions: MBTIQuestion[] = [
    // EI - Extroversion vs Introversion
    {
      id: 1,
      question: 'Pada pesta atau acara sosial, Anda cenderung untuk:',
      dimension: 'EI',
      answerA: 'Bergaul dengan banyak orang dan berinteraksi dengan teman-teman baru (E)',
      answerB: 'Memilih beberapa teman dekat dan percakapan yang bermakna (I)'
    },
    {
      id: 2,
      question: 'Ketika menghadapi masalah, Anda lebih suka:',
      dimension: 'EI',
      answerA: 'Membicarakannya dengan orang lain untuk mendapatkan perspektif (E)',
      answerB: 'Memikirkannya sendiri sebelum berbagi dengan orang lain (I)'
    },
    {
      id: 3,
      question: 'Energi Anda lebih sering datang dari:',
      dimension: 'EI',
      answerA: 'Interaksi dengan orang-orang dan aktivitas eksternal (E)',
      answerB: 'Waktu sendiri dan aktivitas internal/refleksi (I)'
    },
    {
      id: 4,
      question: 'Dalam komunikasi, Anda lebih suka:',
      dimension: 'EI',
      answerA: 'Berbicara untuk memproses pikiran dan ide Anda (E)',
      answerB: 'Mendengarkan dan mengamati sebelum berbicara (I)'
    },

    // SN - Sensing vs Intuition
    {
      id: 5,
      question: 'Saat belajar hal baru, Anda lebih suka:',
      dimension: 'SN',
      answerA: 'Mempelajari fakta konkret dan cara praktis menerapkannya (S)',
      answerB: 'Memahami teori, pola, dan kemungkinan di masa depan (N)'
    },
    {
      id: 6,
      question: 'Anda lebih tertarik pada:',
      dimension: 'SN',
      answerA: 'Apa yang benar-benar terjadi saat ini dan nyata untuk dirasakan (S)',
      answerB: 'Apa yang bisa terjadi dan makna lebih dalam dari sesuatu (N)'
    },
    {
      id: 7,
      question: 'Dalam bekerja pada proyek, Anda cenderung fokus pada:',
      dimension: 'SN',
      answerA: 'Detail-detail spesifik dan tahapan yang jelas (S)',
      answerB: 'Gambaran besar dan hubungan antara elemen-elemen (N)'
    },
    {
      id: 8,
      question: 'Anda menghargai orang-orang yang:',
      dimension: 'SN',
      answerA: 'Praktis dan fokus pada hasil nyata (S)',
      answerB: 'Kreatif dan penuh dengan ide-ide baru (N)'
    },

    // TF - Thinking vs Feeling
    {
      id: 9,
      question: 'Saat membuat keputusan penting, Anda lebih mengandalkan:',
      dimension: 'TF',
      answerA: 'Logika dan analisis objektif tentang pro dan kontra (T)',
      answerB: 'Nilai-nilai pribadi dan dampak emosional pada orang lain (F)'
    },
    {
      id: 10,
      question: 'Kritik dari orang lain membuat Anda:',
      dimension: 'TF',
      answerA: 'Berpikir tentang apakah kritik tersebut dapat diterapkan (T)',
      answerB: 'Mempertanyakan hubungan atau kualitas pekerjaan Anda (F)'
    },
    {
      id: 11,
      question: 'Di tempat kerja, Anda lebih peduli dengan:',
      dimension: 'TF',
      answerA: 'Efisiensi, keadilan, dan pencapaian tujuan (T)',
      answerB: 'Harmoni tim, kepedulian terhadap orang lain, dan dukungan (F)'
    },
    {
      id: 12,
      question: 'Anda percaya bahwa cara terbaik untuk memimpin adalah dengan:',
      dimension: 'TF',
      answerA: 'Logika, standar yang jelas, dan konsistensi (T)',
      answerB: 'Empati, pengertian, dan memotivasi melalui inspirasi (F)'
    },

    // JP - Judging vs Perceiving
    {
      id: 13,
      question: 'Dalam kehidupan sehari-hari, Anda lebih suka rasa:',
      dimension: 'JP',
      answerA: 'Terencana, terorganisir, dan tahu apa yang akan terjadi (J)',
      answerB: 'Fleksibel, spontan, dan terbuka terhadap kemungkinan baru (P)'
    },
    {
      id: 14,
      question: 'Ketika menghadapi tenggat waktu, Anda cenderung:',
      dimension: 'JP',
      answerA: 'Mulai lebih awal dan bekerja secara konsisten menjelang batas waktu (J)',
      answerB: 'Menunggu lebih lama dan bekerja dengan adrenalin mendekati tenggat waktu (P)'
    },
    {
      id: 15,
      question: 'Lingkungan kerja ideal Anda adalah:',
      dimension: 'JP',
      answerA: 'Terstruktur dengan aturan, tanggung jawab, dan prosedur yang jelas (J)',
      answerB: 'Fleksibel dengan kebebasan untuk beradaptasi dan berkreasi sesuai kebutuhan (P)'
    },
    {
      id: 16,
      question: 'Anda menganggap hal-hal yang belum selesai sebagai:',
      dimension: 'JP',
      answerA: 'Sesuatu yang harus diselesaikan segera (J)',
      answerB: 'Peluang untuk terus menyesuaikan dan meningkatkan (P)'
    }
  ];

  constructor() {}

  getQuestions(): MBTIQuestion[] {
    return this.questions;
  }

  getCurrentQuestion(): MBTIQuestion {
    const state = this.quizStateSubject.value;
    return this.questions[state.currentQuestion];
  }

  recordAnswer(answer: MBTIAnswerScale): void {
    const state = this.quizStateSubject.value;
    const currentQuestion = this.questions[state.currentQuestion];

    // Record answer
    state.answers.push({
      questionId: currentQuestion.id,
      selectedAnswer: answer
    });

    // Update scores with 5-point scale
    this.applyScaledScore(state.scores, currentQuestion.dimension, answer);

    // Move to next question or complete quiz
    if (state.currentQuestion < this.questions.length - 1) {
      state.currentQuestion++;
    } else {
      state.isCompleted = true;
      state.result = this.calculateMBTIType(state.scores);
      this.saveResultToLocal(state.result);
    }

    this.quizStateSubject.next({ ...state });
  }

  getSavedResults(): SavedMBTIResult[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    const raw = localStorage.getItem(this.storageKey);
    if (!raw) {
      return [];
    }

    try {
      const parsed = JSON.parse(raw) as SavedMBTIResult[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  deleteSavedResult(id: string): void {
    const updated = this.getSavedResults().filter(item => item.id !== id);
    this.writeSavedResults(updated);
  }

  clearSavedResults(): void {
    this.writeSavedResults([]);
  }

  private saveResultToLocal(result: MBTIResult): void {
    const saved = this.getSavedResults();
    const entry: SavedMBTIResult = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
      result
    };

    saved.unshift(entry);
    this.writeSavedResults(saved.slice(0, 30));
  }

  private writeSavedResults(results: SavedMBTIResult[]): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(this.storageKey, JSON.stringify(results));
  }

  private applyScaledScore(scores: MBTIScores, dimension: keyof MBTIScores, answer: MBTIAnswerScale): void {
    const firstKey = dimension[0] as 'E' | 'S' | 'T' | 'J';
    const secondKey = dimension[1] as 'I' | 'N' | 'F' | 'P';

    const weightMap: Record<MBTIAnswerScale, { first: number; second: number }> = {
      1: { first: 2, second: 0 },
      2: { first: 1, second: 0 },
      3: { first: 1, second: 1 },
      4: { first: 0, second: 1 },
      5: { first: 0, second: 2 }
    };

    const weight = weightMap[answer];
    const dimensionScores = scores[dimension] as Record<string, number>;
    dimensionScores[firstKey] += weight.first;
    dimensionScores[secondKey] += weight.second;
  }

  private calculateMBTIType(scores: MBTIScores): MBTIResult {
    // Determine each dimension based on scores
    const EI = scores.EI.E >= scores.EI.I ? 'E' : 'I';
    const SN = scores.SN.S >= scores.SN.N ? 'S' : 'N';
    const TF = scores.TF.T >= scores.TF.F ? 'T' : 'F';
    const JP = scores.JP.J >= scores.JP.P ? 'J' : 'P';

    const mbtiType = `${EI}${SN}${TF}${JP}`;
    return MBTI_DESCRIPTIONS[mbtiType] || MBTI_DESCRIPTIONS['INTP']; // Default fallback
  }

  resetQuiz(): void {
    this.quizStateSubject.next({
      currentQuestion: 0,
      answers: [],
      scores: this.initializeScores(),
      isCompleted: false
    });
  }

  private initializeScores(): MBTIScores {
    return {
      EI: { E: 0, I: 0 },
      SN: { S: 0, N: 0 },
      TF: { T: 0, F: 0 },
      JP: { J: 0, P: 0 }
    };
  }

  getProgress(): number {
    const state = this.quizStateSubject.value;
    return Math.round(((state.currentQuestion + 1) / this.questions.length) * 100);
  }
}
