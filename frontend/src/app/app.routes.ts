import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { MatchCenterComponent } from './components/match-center/match-center.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { PlayerListComponent } from './components/player-list/player-list.component';
import { PlayerDetailComponent } from './components/player-detail/player-detail.component';
import { NewsListComponent } from './components/news-list/news-list.component';
import { NewsDetailComponent } from './components/news-detail/news-detail.component';
import { NewsPublishComponent } from './components/news-publish/news-publish.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'match/:id', component: MatchCenterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'players', component: PlayerListComponent },
  { path: 'player/:id', component: PlayerDetailComponent },
  { path: 'news', component: NewsListComponent },
  { path: 'news/publish', component: NewsPublishComponent },
  { path: 'news/:id', component: NewsDetailComponent },
  { path: '**', redirectTo: '' }
];
