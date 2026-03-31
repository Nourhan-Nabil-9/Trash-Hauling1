import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { initFlowbite } from 'flowbite';

initFlowbite();
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
