# Description

This is the backend server for the project, built with Node.js, Express, and integrated with Auth0 for authentication.

# Prerequisites

Node.js
npm or yarn
Auth0 account

# Installation

Clone the repository:

git clone https://github.com/parida-dev26/auth-backend.git
cd your-repo/backend

Install dependencies:

npm install

or

yarn install

Create a .env file in the root directory and add the following variables

PORT= 8000

# To verify token from frontend

AUTH0_DOMAIN=

# SMTP

EMAIL_HOST=
EMAIL_PORT=
EMAIL_USER=
EMAIL_PASS=

Start the server:
npm start
or
yarn start

# Auth0 Configuration

Go to Auth0 Dashboard.
Create an API and note the Identifier (Audience).
Copy the Domain and Audience, then paste them into the .env file.
Configure API permissions in Auth0.

# API Endpoints

POST /auth/callback - Receives the Auth0 token from the frontend and processes authentication.
