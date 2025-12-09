import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { TaskStatus } from '../../models/task-status.enum';
import { TaskPriority } from '../../models/task-priority.enum';
import { TaskFormComponent } from '../task-form/task-form.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule, MatSelectModule, MatDialogModule, MatSnackBarModule, MatProgressSpinnerModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  loading = true;

  selectedStatus: TaskStatus | undefined;
  selectedPriority: TaskPriority | undefined;

  TaskStatus = TaskStatus;
  TaskPriority = TaskPriority;

  statusOptions = [
    { value: undefined, label: 'Tous' },
    { value: TaskStatus.TODO, label: 'À faire' },
    { value: TaskStatus.IN_PROGRESS, label: 'En cours' },
    { value: TaskStatus.DONE, label: 'Terminé' }
  ];

  priorityOptions = [
    { value: undefined, label: 'Toutes' },
    { value: TaskPriority.LOW, label: 'Basse' },
    { value: TaskPriority.MEDIUM, label: 'Moyenne' },
    { value: TaskPriority.HIGH, label: 'Haute' }
  ];

  constructor(
    private taskService: TaskService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.taskService.getAllTasks(this.selectedStatus, this.selectedPriority).subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Erreur lors du chargement des tâches', 'Fermer', { duration: 3000 });
      }
    });
  }

  openTaskDialog(task?: Task): void {
    const dialogRef = this.dialog.open(TaskFormComponent, {
      width: '600px',
      data: { task }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (task) {
          this.updateTask(task.id!, result);
        } else {
          this.createTask(result);
        }
      }
    });
  }

  createTask(task: Task): void {
    this.taskService.createTask(task).subscribe({
      next: () => {
        this.snackBar.open('Tâche créée avec succès', 'Fermer', { duration: 3000 });
        this.loadTasks();
      },
      error: () => {
        this.snackBar.open('Erreur lors de la création de la tâche', 'Fermer', { duration: 3000 });
      }
    });
  }

  updateTask(id: number, task: Task): void {
    this.taskService.updateTask(id, task).subscribe({
      next: () => {
        this.snackBar.open('Tâche modifiée avec succès', 'Fermer', { duration: 3000 });
        this.loadTasks();
      },
      error: () => {
        this.snackBar.open('Erreur lors de la modification de la tâche', 'Fermer', { duration: 3000 });
      }
    });
  }

  deleteTask(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.snackBar.open('Tâche supprimée avec succès', 'Fermer', { duration: 3000 });
          this.loadTasks();
        },
        error: () => {
          this.snackBar.open('Erreur lors de la suppression de la tâche', 'Fermer', { duration: 3000 });
        }
      });
    }
  }

  getStatusLabel(status: TaskStatus): string {
    const labels = {
      [TaskStatus.TODO]: 'À faire',
      [TaskStatus.IN_PROGRESS]: 'En cours',
      [TaskStatus.DONE]: 'Terminé'
    };
    return labels[status];
  }

  getPriorityLabel(priority: TaskPriority): string {
    const labels = {
      [TaskPriority.LOW]: 'Basse',
      [TaskPriority.MEDIUM]: 'Moyenne',
      [TaskPriority.HIGH]: 'Haute'
    };
    return labels[priority];
  }
}
