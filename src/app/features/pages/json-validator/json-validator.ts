import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-json-validator',
  imports: [FormsModule,CommonModule],
  templateUrl: './json-validator.html',
  styleUrl: './json-validator.scss',
})
export class JsonValidator {
  jsonInput:string='';
  isValid:Boolean=false;
  errorMessage='';
  validateJson(){
    try{
      JSON.parse(this.jsonInput);
      this.errorMessage='';
    }
    catch(error:any){
      this.isValid=false;
      this.errorMessage=error.message;
    }
  }
  clear(){
    this.jsonInput=''
    this.errorMessage=''
    this.isValid=false
  }

}
