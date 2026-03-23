import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CoreModule } from './core/core.module';

@NgModule({
    imports: [
        BrowserModule,
        CoreModule,
    ],
    exports: []
})
export class AppModule { }
