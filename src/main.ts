import {enableProdMode, provideZoneChangeDetection} from '@angular/core';
import {platformBrowserDynamic} from '@angular/platform-browser-dynamic';

import {AppModule} from './app/app.module';
import {environment} from './environments/environment';

if (environment.production) {
  enableProdMode();
}
platformBrowserDynamic()
  .bootstrapModule(AppModule, {
    // Un solo giro di change detection per frame invece di uno per evento: la mappa vettoriale
    // fa centinaia di fetch, Promise e requestAnimationFrame per vista (oc:9085)
    applicationProviders: [provideZoneChangeDetection({eventCoalescing: true, runCoalescing: true})],
  })
  .catch(err => console.log(err));
