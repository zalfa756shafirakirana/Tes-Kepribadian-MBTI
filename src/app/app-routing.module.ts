import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'mbti',
    loadChildren: () => import('./mbti-quiz/mbti-quiz.module').then(m => m.MbtiQuizModule)
  },
  {
    path: 'mbti-quiz',
    redirectTo: 'mbti/quiz',
    pathMatch: 'full'
  },
  {
    path: 'mbti-result',
    redirectTo: 'mbti/result',
    pathMatch: 'full'
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
