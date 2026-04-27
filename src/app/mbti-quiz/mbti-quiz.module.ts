import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { MbtiQuizComponent } from './mbti-quiz.component';
import { MbtiResultComponent } from './mbti-result.component';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'quiz',
    component: MbtiQuizComponent
  },
  {
    path: 'result',
    component: MbtiResultComponent
  },
  {
    path: '',
    redirectTo: 'quiz',
    pathMatch: 'full'
  }
];

@NgModule({
  declarations: [
    MbtiQuizComponent,
    MbtiResultComponent
  ],
  imports: [
    CommonModule,
    IonicModule,
    RouterModule.forChild(routes)
  ]
})
export class MbtiQuizModule { }
