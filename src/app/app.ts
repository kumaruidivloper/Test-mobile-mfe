import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected title = 'mobile-mfe-app';

  message = '';

  ngOnInit() {
    window.addEventListener('message', (event) => {
      if (event.data && event.data.from === 'host') {
        this.message = event.data.text;
      }
    });
  }

  sendToHost() {
    window.parent.postMessage({ from: 'mfe', text: 'Hello from MFE!' }, '*');
  }
}
