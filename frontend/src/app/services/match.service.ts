import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import * as signalR from '@microsoft/signalr';
import { Match, Innings, CommentaryEntry, Player, NewsArticle } from '../models/cricket.models';

@Injectable({
  providedIn: 'root'
})
export class MatchService {
  private apiBaseUrl = 'http://localhost:5280';
  private apiUrl = `${this.apiBaseUrl}/api/matches`;
  private scrapingUrl = `${this.apiBaseUrl}/api/scraping`;
  private hubUrl = `${this.apiBaseUrl}/hubs/match`;

  private hubConnection!: signalR.HubConnection;
  private matchUpdateSubject = new Subject<Match>();
  private commentaryUpdateSubject = new Subject<CommentaryEntry>();

  constructor(private http: HttpClient) {
    this.initSignalR();
  }

  // Matches REST API
  getMatches(): Observable<Match[]> {
    return this.http.get<Match[]>(this.apiUrl);
  }

  getMatch(id: string): Observable<Match> {
    return this.http.get<Match>(`${this.apiUrl}/${id}`);
  }

  getScorecard(id: string): Observable<Innings[]> {
    return this.http.get<Innings[]>(`${this.apiUrl}/${id}/scorecard`);
  }

  getCommentary(id: string): Observable<CommentaryEntry[]> {
    return this.http.get<CommentaryEntry[]>(`${this.apiUrl}/${id}/commentary`);
  }

  // Player Center REST API
  getPlayers(name?: string): Observable<Player[]> {
    const url = name ? `${this.apiBaseUrl}/api/players?name=${name}` : `${this.apiBaseUrl}/api/players`;
    return this.http.get<Player[]>(url);
  }

  getPlayer(id: number): Observable<Player> {
    return this.http.get<Player>(`${this.apiBaseUrl}/api/players/${id}`);
  }

  // News Center REST API
  getNews(): Observable<NewsArticle[]> {
    return this.http.get<NewsArticle[]>(`${this.apiBaseUrl}/api/news`);
  }

  getNewsArticle(id: number): Observable<NewsArticle> {
    return this.http.get<NewsArticle>(`${this.apiBaseUrl}/api/news/${id}`);
  }

  publishNewsArticle(article: any): Observable<any> {
    return this.http.post<any>(`${this.apiBaseUrl}/api/news`, article);
  }

  // Scraping Control Center REST API
  getScrapeJobs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.scrapingUrl}/jobs`);
  }

  getScrapeLogs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.scrapingUrl}/logs`);
  }

  runScrapeJob(jobName: string): Observable<any> {
    return this.http.post<any>(`${this.scrapingUrl}/run/${jobName}`, {});
  }

  // SignalR Stream subscriptions
  getMatchUpdates(): Observable<Match> {
    return this.matchUpdateSubject.asObservable();
  }

  getCommentaryUpdates(): Observable<CommentaryEntry> {
    return this.commentaryUpdateSubject.asObservable();
  }

  private initSignalR() {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(this.hubUrl)
      .withAutomaticReconnect()
      .build();

    this.hubConnection.start()
      .then(() => console.log('SignalR connection established!'))
      .catch(err => console.error('Error establishing SignalR connection: ', err));

    this.hubConnection.on('MatchUpdate', (match: Match) => {
      this.matchUpdateSubject.next(match);
    });

    this.hubConnection.on('CommentaryUpdate', (entry: CommentaryEntry) => {
      this.commentaryUpdateSubject.next(entry);
    });
  }

  joinMatchGroup(matchId: string) {
    this.hubConnection.start()
      .then(() => {
        this.hubConnection.invoke('JoinMatchGroup', matchId)
          .catch(err => console.error('Error joining match group: ', err));
      })
      .catch(() => {
        if (this.hubConnection.state === signalR.HubConnectionState.Connected) {
          this.hubConnection.invoke('JoinMatchGroup', matchId)
            .catch(err => console.error('Error joining match group: ', err));
        }
      });
  }

  leaveMatchGroup(matchId: string) {
    if (this.hubConnection.state === signalR.HubConnectionState.Connected) {
      this.hubConnection.invoke('LeaveMatchGroup', matchId)
        .catch(err => console.error('Error leaving match group: ', err));
    }
  }
}
