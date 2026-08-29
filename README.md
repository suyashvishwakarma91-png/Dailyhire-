# DailyHire Native

DailyHire React → React Native Conversion Prompt

Convert my existing DailyHire project from React + Vite to React Native.

Important Instructions

This is NOT a redesign or a new project.

The goal is to recreate the exact same application in React Native while preserving all existing functionality, UI, navigation flow, business logic, validations, and user experience.

Keep Everything Exactly the Same

App name: DailyHire

All screens

All features

All user flows

All authentication logic

All validations

All Supabase integration

All database tables and queries

All APIs

All business logic

All worker and employer functionality

All colors

All typography

All spacing

All icons

All animations (or the closest React Native equivalent)

All loading states

All error handling

All empty states

All success messages

All permissions and security rules

The application should look and behave as closely as possible to the current React + Vite version.

Only Change the Technology

Replace only the web-specific implementation with React Native equivalents.

For example:

HTML elements → React Native components (View, Text, Image, ScrollView, TextInput, Pressable, etc.)

CSS → React Native styling (or NativeWind if already used)

Web navigation → React Navigation

Web-specific APIs → React Native APIs

Do not change any functionality because of the migration.

Backend

Continue using the existing Supabase project.

Do not change:

Database schema

Authentication

Storage

Row Level Security

Queries

Business logic

Reuse everything that is already working.

Project Structure

Create a clean, scalable, production-ready React Native project with proper folder organization.

Use modern best practices and keep the code clean, reusable, and maintainable.

UI Requirement

The React Native application must look almost identical to the existing React + Vite application.

Do not redesign screens.

Do not change layouts unless absolutely required by React Native.

Maintain consistent spacing, colors, typography, icons, cards, buttons, and user experience.

Android Focus

This project is intended for Android.

Optimize layouts, performance, gestures, scrolling, keyboard handling, and responsiveness for Android devices.

Very Important

Do NOT remove any feature.

Do NOT add new features.

Do NOT simplify existing functionality.

Do NOT modify the business logic.

Do NOT change the database.

Do NOT change the user flow.

Do NOT redesign the UI.

Only replace the web implementation with React Native while keeping the application functionally and visually the same.

The final result should feel like the original DailyHire app, but built natively with React Native.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d3207183-89c5-4c25-a8e1-0374dd33b3c4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
