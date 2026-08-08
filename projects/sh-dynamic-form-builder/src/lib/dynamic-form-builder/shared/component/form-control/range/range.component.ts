import { Component, Input } from '@angular/core';
import { UntypedFormControl, FormGroup } from '@angular/forms';
import { IMainFieldItem } from '../../../model/main-field-item.interface';
@Component({
  selector: 'lib-range',
  templateUrl: './range.component.html',
  styleUrls: ['./range.component.scss']
})
export class RangeComponent {
  @Input() field!: IMainFieldItem;
  @Input() form!: FormGroup;
  get control(): UntypedFormControl {
    return this.form?.controls[this.field?.name] as UntypedFormControl;
  }
  constructor() { }
}