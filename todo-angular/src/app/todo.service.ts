import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TodoItem { id: number; title: string; isDone: boolean; }

@Injectable({ providedIn: 'root' })
export class TodoService {
  private http = inject(HttpClient);

  // Point to your API port (5294). If you later pin API to 5000, update here.
  private base = 'http://localhost:5294/api/todos';

  list(): Observable<TodoItem[]> {
    return this.http.get<TodoItem[]>(this.base);
  }

  add(title: string): Observable<TodoItem> {
    return this.http.post<TodoItem>(this.base, { title });
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
