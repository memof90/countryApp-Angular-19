import { Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { debounceTime, Subject, Subscription } from 'rxjs';

@Component({
  selector: 'shared-searchbox',
  templateUrl: './searchbox.component.html',
  styles: [
  ]
})
export class SearchboxComponent implements OnInit, OnDestroy {

  private debouncer: Subject<String> = new Subject<String>();
  private debouncerSuscription?: Subscription;

  @ViewChild('txtTagInput')
  tagInput!: ElementRef<HTMLInputElement>;

  @Output()
  public onValue: EventEmitter<String> = new EventEmitter();

  @Output()
  public onDebounce: EventEmitter<String> = new EventEmitter();

  @Input()
  public placeholder: string = '';

  @Input()
  public initialValue: String = '';

  searchTag(value: string) {
    const newTag = this.tagInput.nativeElement.value;
    this.onValue.emit(value);
    console.log({newTag})
  }

  onKeyPress(searchTerm: string) {
    this.debouncer.next(searchTerm);
  }

  ngOnInit(): void {
   this.debouncerSuscription = this.debouncer
    .pipe(
      debounceTime(300)
    )
    .subscribe( value => {
      this.onDebounce.emit(value);
    })
  }

  ngOnDestroy(): void {
    this.debouncerSuscription?.unsubscribe();
  }
}
