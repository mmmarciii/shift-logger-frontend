import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Shift } from './shift';

import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-shift-dialog',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [CommonModule, FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatDatepickerModule],
  template: `
    <h2 mat-dialog-title>{{ data.id ? 'Edit Shift' : 'Add New Shift' }}</h2>
    <mat-dialog-content>
      <div style="display: flex; flex-direction: column; gap: 15px; padding-top: 10px;">
        <mat-form-field appearance="outline">
          <mat-label>User Name</mat-label>
          <input matInput [(ngModel)]="data.userName">
        </mat-form-field>
        
        <mat-form-field appearance="outline" style="width: 100%;">
          <mat-label>Start Date and Time</mat-label>
          <input matInput type="datetime-local" [(ngModel)]="data.startDate"(click)="$any($event.target).showPicker()">
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%;">
          <mat-label>End Date and Time</mat-label>
          <input matInput type="datetime-local" [(ngModel)]="data.endDate"(click)="$any($event.target).showPicker()">
        </mat-form-field>
    </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onNoClick()">Cancel</button>
      <button mat-raised-button color="primary" [mat-dialog-close]="data">Save</button>
    </mat-dialog-actions>
  `
})
export class ShiftDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ShiftDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Shift
  ) {}

  onNoClick(): void {
    this.dialogRef.close();
  }
}