import { Component, input, Input } from '@angular/core';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-loader',
  styleUrl: './loader.scss',
  templateUrl: './loader.html',
})
export class Loader {
//@Input() starting!: string;
  //@Input() message!: string;
  starting = input.required<string>();
  message = input.required<string>();
}
