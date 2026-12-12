# 🧠 BeyondTicks

### A Smarter Way to Track, Understand, and Manage Your Tics.

<p align="center">
  A privacy-conscious health tracking application designed to help individuals monitor tic activity, identify patterns, maintain structured health records, and prepare for more informed conversations with healthcare professionals.
</p>

<p align="center">
  ![Status](https://img.shields.io/badge/Status-Local%20Prototype-blue)
  ![Language](https://img.shields.io/badge/Language-Albanian-red)
  ![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react)
  ![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite)
  ![Security](https://img.shields.io/badge/Security-PBKDF2%20%2B%20Salt-green)
</p>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Application Structure](#-application-structure)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Security & Privacy](#-security--privacy)
- [Data Management](#-data-management)
- [Medical Disclaimer](#-medical-disclaimer)
- [Roadmap](#-roadmap)
- [Project Information](#-project-information)

---

## 📌 Overview

**BeyondTicks** is a web-based application developed to simplify the process of tracking and understanding tic-related activity.

The platform provides users with a centralized environment where they can document episodes, monitor daily activity, explore historical patterns, access educational resources, and generate structured reports for healthcare consultations.

Beyond basic tracking, BeyondTicks focuses on usability, structured data management, privacy awareness, and accessibility.

The application is designed with a modular architecture, providing a clear separation between its core functionalities and allowing users to navigate between different features through an intuitive interface.

> **Important Medical Notice:** BeyondTicks is an educational and demonstrative software project. It does not provide medical diagnoses, treatment recommendations, or replace professional medical care.

---

## ✨ Key Features

BeyondTicks is organized into five core modules, each designed to address a specific aspect of tic activity monitoring and personal data management.

### 🏠 1. Dashboard

A centralized overview of the user's tracking activity.

- Overview of current tracking information.
- Quick-access actions for registering new episodes.
- At-a-glance information about recent activity.
- Simplified navigation to the application's main modules.

### 📊 2. Activity & History

A structured environment for reviewing previously recorded activity.

- Historical overview of recorded tic episodes.
- Daily activity tracking.
- Structured summaries for healthcare consultations.
- Frequently Asked Questions (FAQ).
- Educational information and resources.

### 🛠️ 3. Tracking Tools

A collection of tools designed to support everyday monitoring.

- Quick tic episode registration.
- Guided breathing exercises.
- Educational cards and explanatory resources.
- Accessible tracking functionality.

### 🔐 4. Account & Security

Account-related functionality with an emphasis on user control and security.

- User profile management.
- Password management.
- Security activity tracking.
- Preference management.
- Account-related settings.

### 🛡️ 5. Privacy & Data Management

Tools that provide users with greater control over their application data.

- User-controlled data management.
- Data export functionality.
- Permanent deletion of locally stored application data.
- Privacy-conscious application design.

---

## 🧰 Technology Stack

BeyondTicks is built using modern web development technologies.

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| Vite | Development server and build tooling |
| JavaScript | Application logic |
| CSS | Styling and responsive interface |
| PBKDF2 | Password hashing mechanism |
| Salt | Additional protection for password hashing |

### Development Environment

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

---

## 🏗️ Application Structure

The application follows a modular approach, organizing functionality into independent sections.

| Module | Responsibility |
|---|---|
| Dashboard | Overview and quick actions |
| Activity | Historical tracking and reports |
| Tools | Episode registration and guided exercises |
| Account | Profile and security management |
| Privacy | Data export and deletion |

This structure helps maintain separation of concerns, improves maintainability, and provides a foundation for future feature development.

---

## 🚀 Getting Started

Follow the instructions below to set up and run BeyondTicks in your local development environment.

### Prerequisites

Make sure the following tools are installed:

- [Node.js (LTS)](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)

### Installation

**1. Clone the repository**

```bash
git clone <YOUR_REPOSITORY_URL>
```

**2. Navigate to the project directory**

```bash
cd BeyondTicks
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Once the development server starts, open the local URL displayed in your terminal.

By default, Vite typically uses:

```text
http://localhost:5173
```

---

## ⚙️ Available Scripts

The following commands are used during development and production builds.

| Command | Description |
|---|---|
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts the development server |
| `npm run build` | Generates an optimized production build |
| `npm run preview` | Previews the production build locally |

---

## 🔒 Security & Privacy

Security and privacy are important considerations in the development of BeyondTicks.

The application incorporates security-conscious design principles, including:

- **Password Hashing:** PBKDF2-based password hashing with salt.
- **Data Management:** User-accessible data export and deletion functionality.
- **Privacy Awareness:** Designed to minimize unnecessary exposure of personal information.
- **User Control:** Provides functionality for managing locally stored application information.

Security implementations and data storage behavior should be evaluated against the actual application code before production deployment.

---

## 💾 Data Management

BeyondTicks provides functionality that allows users to manage their application data.

The data management module focuses on:

- Maintaining organized tracking records.
- Exporting available application data.
- Deleting stored information when required.
- Giving users greater control over their personal records.

The application is currently intended for local demonstration and educational purposes.

---

## 🩺 Medical Disclaimer

BeyondTicks is not a medical device and is not intended to diagnose, treat, cure, or prevent any medical condition.

All information recorded through the application is intended for personal monitoring and educational purposes.

The application does not replace professional medical evaluation, diagnosis, or treatment.

Users should consult qualified healthcare professionals regarding medical concerns and treatment decisions.

---

## 🗺️ Roadmap

The following improvements represent potential future development directions for BeyondTicks.

- [ ] Advanced activity analytics and data visualizations.
- [ ] More detailed historical reporting.
- [ ] Enhanced accessibility and responsive design.
- [ ] Improved data export formats.
- [ ] Expanded educational resources.
- [ ] Additional security enhancements.
- [ ] Improved application performance and maintainability.
- [ ] Further user interface refinements.

---

## 🎯 Project Goals

The primary goals behind BeyondTicks are:

- Simplify the process of documenting tic-related activity.
- Encourage structured personal monitoring.
- Make relevant information easier to understand.
- Support more informed conversations with healthcare professionals.
- Explore the application of modern web technologies in digital health solutions.

---

## 👨‍💻 Project Information

**BeyondTicks** is an independent educational software project developed to explore modern web development, user-centered design, privacy-conscious application architecture, and digital health tracking.

The project combines frontend development, application security concepts, data organization, and interface design into a single integrated platform.

---

<p align="center">

  **BeyondTicks**

  *Track better. Understand more. Go beyond ticks.*

  Built with care and purpose.

</p>
