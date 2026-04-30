import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { OrderForm } from '../../models/order-form.model';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [CommonModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './order-form.component.html',
  styleUrl: './order-form.component.scss'
})
export class OrderFormComponent implements OnChanges {
  private readonly phoneInputPattern = /^[0-9+\-()\s]$/;
  private readonly phoneSanitizePattern = /[^0-9+\-()\s]/g;

  @Input() product: Product | null = null;
  @Input() isSubmitting = false;
  @Input() resetToken = 0;
  @Output() submitted = new EventEmitter<OrderForm>();

  readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)]
    }),
    address: new FormControl('', { nonNullable: true }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^\+?[0-9()\-\s]{10,20}$/)
      ]
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    })
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['resetToken'] && !changes['resetToken'].firstChange) {
      this.form.reset();
    }
  }

  blockDot(event: KeyboardEvent): void {
    if (event.key === '.') {
      event.preventDefault();
    }
  }

  blockDotInput(event: InputEvent): void {
    if (event.data?.includes('.')) {
      event.preventDefault();
    }
  }

  removeDotsFromName(): void {
    const control = this.form.controls.name;
    const value = control.value;

    if (value.includes('.')) {
      control.setValue(value.replaceAll('.', ''), { emitEvent: false });
    }
  }

  blockInvalidPhoneChar(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) {
      return;
    }

    if (!this.phoneInputPattern.test(event.key)) {
      event.preventDefault();
    }
  }

  blockInvalidPhoneInput(event: InputEvent): void {
    if (event.data && this.phoneSanitizePattern.test(event.data)) {
      event.preventDefault();
    }
  }

  sanitizePhone(): void {
    const control = this.form.controls.phone;
    const value = control.value;
    const sanitized = value.replace(this.phoneSanitizePattern, '');

    if (value !== sanitized) {
      control.setValue(sanitized, { emitEvent: false });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const form = this.form.getRawValue();

    this.submitted.emit({
      productId: this.product?.id ?? null,
      name: form.name,
      address: form.address,
      phone: form.phone,
      email: form.email
    });
  }
}
