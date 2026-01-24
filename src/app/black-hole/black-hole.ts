import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-black-hole',
  standalone: true,
  templateUrl: './black-hole.html',
  styleUrls: ['./black-hole.scss']
})
export class BlackHole implements OnInit {
  ngOnInit(): void {
    // Add initialization logic here
    console.log('BlackHole component initialized');
  }
}
