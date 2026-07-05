import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  public headerParams={
    logoTitle:'</> DEVTOOlKIT',
  }
  public navigationData=[
    {
      id:1,
      label:'Tools',
      routerLink:'/tools'
    },
    {
      id:2,
      label:'About',
      routerLink:'/about'
    }
  ]
}
