
import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { ContactService } from 'src/app/contactservice/contact.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  success = false;

  isSubmitting = false;

  errorMessage = '';

  constructor(
    private contactService: ContactService
  ) {}

  submit(form: NgForm): void {

    // Prevent multiple clicks
    if (this.isSubmitting) {
      return;
    }

    // Validate form
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    // Lock the form immediately
    this.isSubmitting = true;

    this.success = false;
    this.errorMessage = '';

    // Send contact form data
    this.contactService.sendData(form.value)
      .pipe(
        finalize(() => {
          // Unlock after request completes or fails
          this.isSubmitting = false;
        })
      )
      .subscribe({

        next: (response) => {

          this.success = true;

          // Clear the form after successful submission
          form.resetForm();

        },

        error: (error) => {

          console.error('Contact form error:', error);

          this.success = false;

          this.errorMessage =
            'Unable to send your message. Please try again.';

        }

      });

  }

}
