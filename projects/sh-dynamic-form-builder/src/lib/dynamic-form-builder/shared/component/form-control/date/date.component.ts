import { Component, Input } from '@angular/core';
import { UntypedFormControl, FormGroup } from '@angular/forms';
import { IMainFieldItem } from '../../../model/main-field-item.interface';
import { FormService } from '../../../service/form.service';
@Component({
  selector: 'lib-date',
  templateUrl: './date.component.html',
  styleUrls: ['./date.component.scss']
})
export class DateComponent {
  @Input() field!: IMainFieldItem;
  @Input() form!: FormGroup;
  get control(): UntypedFormControl {
    return this.form?.controls[this.field?.name] as UntypedFormControl;
  }
  get size(): string {
    return this.formService.elementSize();
  }
  constructor(private formService: FormService) { }
}
