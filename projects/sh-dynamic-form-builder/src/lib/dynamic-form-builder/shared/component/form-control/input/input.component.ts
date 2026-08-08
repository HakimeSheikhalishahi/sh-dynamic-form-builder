import { Component, Input } from '@angular/core';
import { UntypedFormControl, FormGroup } from '@angular/forms';
import { IMainFieldItem } from '../../../model/main-field-item.interface';
import { FormService } from '../../../service/form.service';
@Component({
  selector: 'lib-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss']
})
export class InputComponent {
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
