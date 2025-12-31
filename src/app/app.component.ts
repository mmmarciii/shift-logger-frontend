import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Shift } from './shift';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ShiftDialogComponent } from './shift-dialog.component';
import { ShiftService } from './shift.service';


@Component({
  selector: 'app-root',
  standalone: true,
  styleUrl: './app.component.css',
  imports: [
    CommonModule,
    MatCardModule, 
    MatButtonModule, 
    MatTableModule, 
    MatIconModule, 
    MatToolbarModule
  ],
  template: `
    <mat-toolbar color="primary">
      <span>Shifts Management system</span>
    </mat-toolbar>

    <div class="container" style="padding: 20px;">
      <mat-card>
        <mat-card-header class="custom-card-header">
          <mat-card-title>Actual Shifts</mat-card-title>
          
          <span class="spacer"></span>

          <mat-card-actions>
            <button mat-raised-button color="accent" (click)="loadShifts()">
              <mat-icon>refresh</mat-icon> Refresh
            </button>
            <button mat-raised-button color="primary" (click)="addShift()">
              <mat-icon>add</mat-icon> Add new
            </button>
          </mat-card-actions>
        </mat-card-header>
        
        <mat-card-content>
          <table mat-table [dataSource]="shifts" class="mat-elevation-z8" style="width: 100%;" *ngIf="shifts">
            
            <ng-container matColumnDef="userName">
              <th mat-header-cell *matHeaderCellDef> User </th>
              <td mat-cell *matCellDef="let s"> {{s.userName}} </td>
            </ng-container>

            <ng-container matColumnDef="startDate">
              <th mat-header-cell *matHeaderCellDef> Start Date</th>
              <td mat-cell *matCellDef="let s"> 
                {{s.startDate | date:'yyyy.MM.dd HH:mm'}} 
              </td>
            </ng-container>

            <ng-container matColumnDef="endDate">
              <th mat-header-cell *matHeaderCellDef> End Date </th>
              <td mat-cell *matCellDef="let s"> 
                {{s.endDate | date:'yyyy.MM.dd HH:mm'}} 
              </td>
            </ng-container>

            <ng-container matColumnDef="duration">
              <th mat-header-cell *matHeaderCellDef> Duration </th>
              <td mat-cell *matCellDef="let s"> 
              {{ calculateDuration(s.startDate, s.endDate) }}
              </td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef> Operations </th>
              <td mat-cell *matCellDef="let s">
                <button mat-icon-button color="primary" (click)="updateShift(s.id!)">
                  <mat-icon>create</mat-icon>
                </button>
                <button mat-icon-button color="warn" (click)="deleteShift(s.id!)">
                  <mat-icon>delete</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </mat-card-content>
      </mat-card>
    </div>
  `
})
export class AppComponent implements OnInit {
  shifts: Shift[] = [];
  displayedColumns: string[] = ['userName', 'startDate', 'endDate', 'duration', 'actions'];

  constructor(
    private shiftService: ShiftService, 
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.loadShifts();
  }

  loadShifts() {
    this.shiftService.getAll().subscribe(data => this.shifts = data);
  }

  deleteShift(id: number) {
    if (confirm('Are you sure?')) {
      this.shiftService.delete(id).subscribe(() => this.loadShifts());
    }
  }

  addShift() {
    const newShift: Shift = {
      userName: '',
      startDate: new Date().toISOString().slice(0, 16),
      endDate: new Date().toISOString().slice(0, 16)
    };

    const dialogRef = this.dialog.open(ShiftDialogComponent, { width: '400px', data: newShift });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.shiftService.create(result).subscribe(() => this.loadShifts());
      }
    });
  }

  updateShift(id: number) {
    this.shiftService.getById(id).subscribe(data => {
      const dialogRef = this.dialog.open(ShiftDialogComponent, { width: '400px', data: { ...data } });

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.shiftService.update(id, result).subscribe(() => this.loadShifts());
        }
      });
    });
  }

  calculateDuration(start: string, end: string): string {
    const startTime = new Date(start).getTime();
    const endTime = new Date(end).getTime();
    
    const diffMs = endTime - startTime; 
    
    if (diffMs <= 0) return '0h 0m';

    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    return `${hours}h ${minutes}m`;
  }
}