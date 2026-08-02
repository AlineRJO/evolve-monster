import { Component, input, OnInit } from '@angular/core';

@Component({
  selector: 'app-monster',
  templateUrl: './monster.component.html',
  styleUrls: ['./monster.component.scss']
})
export class MonsterComponent implements OnInit {

   mounthImage = input<string>('images/mounth_smile.png');
   noseImage = input<string>('images/nose_frog.png');
   eyeImage = input<string>('images/eye_green.png');

  constructor() { }

  ngOnInit() {
  }

}
