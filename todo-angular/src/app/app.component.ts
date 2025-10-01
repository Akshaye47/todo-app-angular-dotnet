import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService, TodoItem } from './todo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="container">
    <h1>TODOs</h1>

    <form (ngSubmit)="add()" class="add-row">
      <input [(ngModel)]="newTitle" name="title" placeholder="Add a task..." required />
      <button type="submit">Add</button>
    </form>

    <ul class="list">
      <li *ngFor="let t of todos()">
        <span>{{ t.title }}</span>
        <button (click)="del(t.id)" aria-label="Delete {{t.title}}">Delete</button>
      </li>
    </ul>
  </div>
  `,
  styles: [`
    .container { max-width: 640px; margin: 40px auto; font-family: system-ui, Arial; }
    h1 { margin-bottom: 16px; }
    .add-row { display:flex; gap:8px; margin-bottom:16px; }
    input { flex:1; padding:8px 10px; }
    button { padding:8px 12px; cursor:pointer; }
    .list { list-style: none; padding:0; margin:0; display:flex; flex-direction:column; gap:8px; }
    li { display:flex; align-items:center; justify-content:space-between; border:1px solid #ddd; padding:8px 10px; border-radius:6px; }
  `]
})
export class AppComponent {
  private api = inject(TodoService);
  todos = signal<TodoItem[]>([]);
  newTitle = '';

  constructor() { this.load(); }

  load() { this.api.list().subscribe(items => this.todos.set(items)); }

  add() {
    const title = this.newTitle.trim();
    if (!title) return;
    this.api.add(title).subscribe(() => {
      this.newTitle = '';
      this.load();
    });
  }

  del(id: number) { this.api.remove(id).subscribe(() => this.load()); }
}