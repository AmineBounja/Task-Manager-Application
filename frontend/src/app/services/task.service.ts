import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Task } from '../models/task.model';
import { TaskStatus } from '../models/task-status.enum';
import { TaskPriority } from '../models/task-priority.enum';

export interface TaskStatistics {
    total: number;
    todo: number;
    inProgress: number;
    done: number;
    lowPriority: number;
    mediumPriority: number;
    highPriority: number;
}

@Injectable({
    providedIn: 'root'
})
export class TaskService {
    private readonly TASK_URL = `${environment.apiUrl}/tasks`;

    constructor(private http: HttpClient) { }

    /**
     * Get all tasks with optional filters
     */
    getAllTasks(status?: TaskStatus, priority?: TaskPriority): Observable<Task[]> {
        let params = new HttpParams();
        if (status) {
            params = params.set('status', status);
        }
        if (priority) {
            params = params.set('priority', priority);
        }
        return this.http.get<Task[]>(this.TASK_URL, { params });
    }

    /**
     * Get task by ID
     */
    getTaskById(id: number): Observable<Task> {
        return this.http.get<Task>(`${this.TASK_URL}/${id}`);
    }

    /**
     * Create new task
     */
    createTask(task: Task): Observable<Task> {
        return this.http.post<Task>(this.TASK_URL, task);
    }

    /**
     * Update existing task
     */
    updateTask(id: number, task: Task): Observable<Task> {
        return this.http.put<Task>(`${this.TASK_URL}/${id}`, task);
    }

    /**
     * Delete task
     */
    deleteTask(id: number): Observable<void> {
        return this.http.delete<void>(`${this.TASK_URL}/${id}`);
    }

    /**
     * Get task statistics
     */
    getStatistics(): Observable<TaskStatistics> {
        return this.http.get<TaskStatistics>(`${this.TASK_URL}/statistics`);
    }
}
