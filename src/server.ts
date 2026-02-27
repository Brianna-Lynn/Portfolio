import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');
// const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
// const nodemailer = require('nodemailer');

const app = express();
const angularApp = new AngularNodeAppEngine();
// const PORT = process.env['PORT'] || 3000;

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Serve static files from /browser
 */
app.use(cors()); // Enable CORS for cross-origin requests from Angular
app.use(bodyParser.json()); // Parse JSON request bodies

app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 3000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}
app.post('/send-email', (req, res) => {
        const { name, email, message } = req.body;

        // Configure Nodemailer transporter (replace with your email service details)
        // const transporter = nodemailer.createTransport({
        //     service: 'gmail', // e.g., 'gmail', 'outlook', or SMTP details
        //     auth: {
        //         user: 'your-email@example.com', // Your email address
        //         pass: 'your-email-password' // Your email password or app-specific password
        //     }
        // });

        // Define email options
        const mailOptions = {
            from: 'your-email@example.com',
            to: 'briannaluettgen@gmail.com', // Where you want to receive the contact form submissions
            subject: 'New Contact Form Submission',
            html: `
                <p>Name: ${name}</p>
                <p>Email: ${email}</p>
                <p>Message: ${message}</p>
            `
        };

        // Send the email
        // transporter.sendMail(mailOptions, (error: any, info: { response: any; }) => {
        //     if (error) {
        //         console.error('Error sending email:', error);
        //         res.status(500).send({ message: 'Error sending email' });
        //     } else {
        //         console.log('Email sent:', info.response);
        //         res.status(200).send({ message: 'Email sent successfully!' });
        //     }
        // });
    });

// app.listen(PORT, () => {
// console.log(`Server running on port ${PORT}`);
// });

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);



    


