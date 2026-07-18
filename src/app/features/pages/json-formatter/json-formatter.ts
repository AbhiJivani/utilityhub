import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-json-formatter',
  imports: [CommonModule, FormsModule],
  templateUrl: './json-formatter.html',
  styleUrl: './json-formatter.scss',
})
export class JsonFormatter {
  inputJson = '';
  outputJson = '';
  message = '';

  formatJson() {
    try {
      const obj = JSON.parse(this.inputJson);

      this.outputJson = JSON.stringify(obj, null, 4);

      this.message = '✅ Valid JSON';
    } catch (error) {
      this.message = '❌ Invalid JSON';
    }
  }

  minifyJson() {
    try {
      const obj = JSON.parse(this.inputJson);

      this.outputJson = JSON.stringify(obj);

      this.message = '✅ JSON Minified';
    } catch {
      this.message = '❌ Invalid JSON';
    }
  }

  validateJson() {
    try {
      JSON.parse(this.inputJson);

      this.message = '✅ JSON is Valid';
    } catch {
      this.message = '❌ JSON is Invalid';
    }
  }

  clear() {
    this.inputJson = '';
    this.outputJson = '';
    this.message = '';
  }

  copy() {
    navigator.clipboard.writeText(this.outputJson);
    this.message = 'Copied Successfully';
  }
}
