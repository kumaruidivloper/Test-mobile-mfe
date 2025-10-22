import { Component, signal, ApplicationRef, inject } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected title = 'mobile-mfe-app';

 message = signal('');
  time = signal<any>('');
  from = signal('');

  private appRef = inject(ApplicationRef);

  ngOnInit() {
    window.addEventListener('message', (event) => {
      if (event.data && event.data.from === 'host') {
        this.message.set(event.data.text);
        this.time.set(event.data.Time);
        this.from.set(event.data.from);

        // Trigger change detection for the whole app
      this.appRef.tick();
      }
    });
  }

  sendToHost() {
  window.parent.postMessage({ from: 'MFE', text: 'Hello from MFE!', date: Date.now()  }, '*');
  const message = { from: 'MFE', text: 'Hello from MFE!', date: Date.now() };
  
  const webkit = (window as any).webkit;
  if (webkit?.messageHandlers?.mfeToHost) {
    webkit.messageHandlers.mfeToHost.postMessage(JSON.stringify(message));
    console.log('✅ Message sent to iOS');
  } else {
    console.error('❌ webkit.messageHandlers not available');
  }
}
}
