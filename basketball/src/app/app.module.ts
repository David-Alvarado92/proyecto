import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { BasketballScoreboardComponent } from './components/basketball-scoreboard/basketball-scoreboard.component';

@NgModule({
  declarations: [
    AppComponent,
    BasketballScoreboardComponent
  ],
  imports: [
    BrowserModule,
    CommonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }