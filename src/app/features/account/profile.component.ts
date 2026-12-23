import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit, signal } from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { selectCurrentUser } from '../../store/auth/auth.selectors';
import { CustomerService } from '../../services';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { timer } from 'rxjs';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container">
      <h1>My Profile</h1>
      <div class="profile-card">
        @if (saved()) {
          <div class="success-msg">Profile updated successfully!</div>
        }
        @if (error()) {
          <div class="error-msg">{{ error() }}</div>
        }
        <form [formGroup]="form" (ngSubmit)="save()">
          <div class="row">
            <div class="field">
              <label for="firstName">First Name</label>
              <input id="firstName" formControlName="firstName" type="text" />
            </div>
            <div class="field">
              <label for="lastName">Last Name</label>
              <input id="lastName" formControlName="lastName" type="text" />
            </div>
          </div>
          <div class="field">
            <label for="email">Email</label>
            <input id="email" formControlName="email" type="email" />
          </div>
          <div class="field">
            <label for="phone">Phone</label>
            <input id="phone" formControlName="phone" type="tel" />
          </div>
          <div class="field">
            <label for="address">Address</label>
            <textarea id="address" formControlName="address" rows="3"></textarea>
          </div>
          <button type="submit" class="btn-save" [disabled]="saving()">
            {{ saving() ? 'Saving...' : 'Save Changes' }}
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [
    `
      .container {
        max-width: 600px;
        margin: 0 auto;
        padding: 32px 24px;
      }
      h1 {
        font-size: 32px;
        font-weight: 700;
        color: #0f172a;
        margin-bottom: 32px;
      }
      .profile-card {
        background: #fff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 32px;
      }
      .success-msg {
        background: #d1fae5;
        color: #065f46;
        padding: 10px 14px;
        border-radius: 8px;
        margin-bottom: 16px;
      }
      .error-msg {
        background: #fee2e2;
        color: #991b1b;
        padding: 10px 14px;
        border-radius: 8px;
        margin-bottom: 16px;
      }
      .row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
      }
      @media (max-width: 480px) {
        .row { grid-template-columns: 1fr; }
        .container { padding: 16px; }
      }
      .field {
        margin-bottom: 16px;
      }
      label {
        display: block;
        font-size: 14px;
        font-weight: 600;
        color: #334155;
        margin-bottom: 6px;
      }
      input,
      textarea {
        width: 100%;
        padding: 10px 14px;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        font-size: 15px;
        box-sizing: border-box;
      }
      input:focus,
      textarea:focus {
        outline: none;
        border-color: #059669;
      }
      .btn-save {
        background: #059669;
        color: #fff;
        border: none;
        padding: 12px 32px;
        border-radius: 8px;
        font-size: 15px;
        font-weight: 700;
        cursor: pointer;
      }
      .btn-save:disabled {
        background: #94a3b8;
        cursor: not-allowed;
      }
    `,
  ],
})
export class ProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private store = inject(Store);
  private customerService = inject(CustomerService);
  private destroyRef = inject(DestroyRef);

  saving = signal(false);
  saved = signal(false);
  error = signal('');
  customerId: number | null = null;

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    address: [''],
  });

  ngOnInit() {
    this.store.select(selectCurrentUser)
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe((user) => {
      if (user) {
        this.form.patchValue({ firstName: user.firstName, lastName: user.lastName });
      }
    });
  }

  save() {
    if (this.form.invalid) return;
    this.saving.set(true);
    this.error.set('');
    const v = this.form.value;
    if (this.customerId) {
      this.customerService
        .updateCustomer(this.customerId, {
          firstName: v.firstName!,
          lastName: v.lastName!,
          email: v.email!,
          phone: v.phone || undefined,
          address: v.address || undefined,
        })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: () => {
            this.saving.set(false);
            //this.saved.set(true);
            //setTimeout(() => (this.saved.set(false)), 3000);
            this.showSuccessMessage();
          },
          error: (err) => {
            this.saving.set(false);
            this.error.set(err.error?.message || 'Failed to update profile.');
          },
        });
    } else {
      this.saving.set(false);
      //this.saved.set(true);
      //setTimeout(() => (this.saved.set(false)), 3000);
      this.showSuccessMessage();
    }
  }

  private showSuccessMessage(): void {
  this.saved.set(true);

  timer(3000)
    .pipe(
      takeUntilDestroyed(this.destroyRef)
    )
    .subscribe(() => {
      this.saved.set(false);
    });
}
}
