import { Component, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-meeting',
  templateUrl: './meeting.html',
  styleUrls: ['./meeting.css'],
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class MeetingComponent implements OnInit {
  topic = '';
  peopleCount: number | null = null;
  startTime = '';
  msg = '';
  meetings: any[] = [];

  constructor(private api: Api) {}

  ngOnInit(): void {
    console.log("🟢 MeetingComponent initialized");
    this.refresh();
  }

  create() {
    if (!this.topic || !this.peopleCount || !this.startTime) {
      this.msg = 'Please fill all fields';
      console.warn("⚠️ Missing fields:", {
        topic: this.topic,
        peopleCount: this.peopleCount,
        startTime: this.startTime
      });
      return;
    }

    const dt = new Date(this.startTime);
    const mysqlDate = dt.toISOString().slice(0, 19).replace('T', ' ');

    console.log("📤 Creating meeting:", {
      topic: this.topic,
      peopleCount: this.peopleCount,
      startTime: mysqlDate
    });

    this.api.createMeeting({
      topic: this.topic,
      peopleCount: Number(this.peopleCount),
      startTime: mysqlDate
    }).subscribe({
      next: (_: any) => { 
        this.msg = '✅ Meeting created';
        console.log("✅ Meeting created successfully");
        this.topic = '';
        this.peopleCount = null;
        this.startTime = '';
        this.refresh();
      },
      error: (err: any) => {
        console.error("❌ Meeting creation error:", err);
        this.msg = err.error?.error || 'Failed';
      }
    });
  }

  refresh() {
    console.log("🔄 Refreshing meetings...");
    this.api.listMeetings().subscribe({
      next: (rows: any) => {
        console.log("✅ Meetings loaded:", rows);
        this.meetings = rows;
      },
      error: (err: any) => {
        console.error("❌ Error loading meetings:", err);
        this.msg = 'Login required (go to /login)';
      }
    });
  }

  // ✅ Delete meeting handler
  delete(id: number) {
    console.log("🗑️ Deleting meeting with id:", id);
    this.api.deleteMeeting(id).subscribe({
      next: (_: any) => {
        this.msg = '🗑️ Meeting deleted';
        console.log("✅ Deleted successfully");
        this.refresh();
      },
      error: (err: any) => {
        console.error("❌ Delete error:", err);
        this.msg = err.error?.error || 'Failed to delete';
      }
    });
  }
}
