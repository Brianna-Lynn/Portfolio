import { Component, OnInit } from '@angular/core';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NgModel } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { JsonPipe } from '@angular/common';
import { ContactInfo } from '../../classes/contact-info';
import { ApiService } from '../../api';

@Component({
  selector: 'app-contact-component',
  imports: [NzFormModule, ReactiveFormsModule, NzButtonModule, NzInputModule, JsonPipe, FormsModule],
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent implements OnInit {
  // Define the form group
  // validateForm!: FormGroup;
  // name!: string;
  // email!: string;
  // model = new ContactInfo('', '', '');
  // message!: string;

  constructor(private fb: FormBuilder, private http: HttpClient, private apiService: ApiService) { }
    showAlert: boolean = false;
    alertMessage: string = '';
    onSubmit: boolean = false;
    contactFormValues = {
      name: '',
      email: '',
      body: '',
    }
  ngOnInit(): void {
  //   this.apiService.getMessage().subscribe(
  //     (data: any) => {
  //       this.message = data;
  //     },
  //     (error: any) => {
  //       console.error('An error occurred:', error);
  //     }
    // );
  //   this.validateForm = this.fb.group({
  //     name: [null, [Validators.required]],
  //     email: [null, [Validators.email, Validators.required]],
  //     message: [null, [Validators.required]]
  //   });
  
  }

hideAlert() {
  setTimeout(() => {
    this.showAlert = false;
  }, 5000);
}

async submitEmail(contactForm: NgForm) {
  this.onSubmit = true;
  // -- set formData values
  let formData: FormData = new FormData();
  formData.append('name', this.contactFormValues.name);
  formData.append('email', this.contactFormValues.email);
  formData.append('body', this.contactFormValues.body);
  // -- email customization
  formData.append('access_key', 'afae5d75-0a25-403e-85ba-57ae62526874');
  formData.append('subject', 'Email Support From Your Site');
  formData.append('from_name', 'Contact Notification');

  try {
    // -- send email
    const res = await this.apiService.sendEmail(formData);
    if (!res.ok) {
      throw new Error();
    }
    this.alertMessage = 'Email sent successfully!';
    contactForm.reset();
  } catch (err) {
    // handle error
    this.alertMessage = 'Something went wrong, try again later!';
  }
  // -- reset submit and hide alert
  this.onSubmit = false;
  this.showAlert = true;
  this.hideAlert();
}
  

  // submitForm(): void {
  //   // Handle form submission
  //   if (this.validateForm.valid) {
  //     this.http.post('/api/contact', this.validateForm.value).subscribe(
  //       (response) => {
  //         console.log('Form submitted successfully!', response);
  //         this.validateForm.reset(); // Clear the form
  //       },
  //       (error) => {
  //         console.error('Error submitting form:', error);
  //       }
  //     );
  //   }
  // }
}