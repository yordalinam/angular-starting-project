import { Component } from "@angular/core";

@Component({
    //passing a configuration object
    selector: 'app-header',
    standalone: true, //if angular v19+ that would be true by default
    //if standalone is false, the type of compoennt would be module-based
    templateUrl: './header.component.html',
    styleUrl: './header.component.css'
})

export class HeaderComponent {}
//this class will define a component