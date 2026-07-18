import { Component, signal } from '@angular/core';
import {toolsEvent} from '../shared/data/tools-event'
import { RouterLink, RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-tools',
  imports: [RouterLink,RouterOutlet],
  templateUrl: './tools.html',
  styleUrl: './tools.scss',
})
export class Tools {
  public allToolsEvent=signal<any>(toolsEvent);

  ngOnInit(){
    console.log(this.allToolsEvent());
    
  }
}
