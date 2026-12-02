# PriceWise — Project Implementation Overview

**Project:** PriceWise  
**Repository:** [github.com/aishaimt002/pricewise](https://github.com/aishaimt002/pricewise)  
**Project Status:** Core Application Implementation Completed; Statistics and Settings Enhancements Pending  
**Documentation Date:** 1 December 2026

## 1. Project Overview

PriceWise is a mobile application developed using React Native and Expo that helps users calculate product discounts, compare original and discounted prices, and track their calculated savings while shopping.

The application uses barcode scanning to identify products where information is available, while allowing users to manually enter the original product price and applicable discount percentage.

PriceWise provides a centralized experience for calculating discounts, saving calculation records, reviewing calculation history, and analysing shopping savings.

## 2. Technology Stack

- **Frontend:** React Native, Expo
- **UI Framework:** React Native Paper
- **Navigation:** React Navigation
- **Barcode Scanning:** Expo Camera
- **Authentication:** Firebase Authentication
- **Database:** Cloud Firestore
- **Charts:** React Native Gifted Charts
- **Programming Language:** JavaScript

## 3. Implementation Progress

### Phase 1 — Application Foundation and Authentication

**Implementation Date:** November 2026

- Established the React Native and Expo project structure.
- Implemented user registration and login functionality.
- Implemented the Forgot Password workflow.
- Integrated Firebase Authentication.
- Configured persistent authentication using AsyncStorage.
- Implemented authentication-state handling to maintain user sessions.
- Implemented logout functionality.

### Phase 2 — Barcode Scanning and Product Details

**Implementation Date:** November 2026

- Integrated Expo Camera for barcode scanning.
- Implemented barcode scanning and retrieval of scanned values.
- Integrated product information lookup testing through external product APIs.
- Implemented the Product Details screen.
- Added manual original-price and discount-percentage inputs.
- Implemented discount calculations.

**Calculation logic:**

- Discount Amount = Original Price × Discount Percentage / 100
- Final Price = Original Price − Discount Amount
- Savings = Discount Amount

- Added input validation for price and discount values.
- Implemented calculation feedback and save functionality.

### Phase 3 — Firebase and Firestore Integration

**Implementation Date:** November 2026

- Configured Cloud Firestore.
- Established user-specific data storage.
- Implemented the following database structure:

  `users/{uid}/history/{historyId}`

- Integrated Firestore with the Product Details screen.
- Implemented explicit saving of calculations through the Save Calculation action.
- Stored barcode, original price, discount percentage, discount amount, final price, savings, currency, and timestamp.
- Configured Firestore security rules to restrict user access to their own records.

### Phase 4 — Calculation History

**Implementation Date:** November 2026

- Implemented the History screen using Firestore data.
- Integrated real-time calculation retrieval.
- Displayed saved calculations in descending chronological order.
- Added calculation details, including barcode, date, discount percentage, original price, final price, and savings.
- Implemented a dynamic saved-calculation count.
- Added an empty state for users without saved calculations.

### Phase 5 — Dashboard Integration

**Implementation Date:** November 2026

- Implemented the Dashboard interface.
- Integrated recent calculations from Firestore.
- Displayed the two most recent saved calculations.
- Implemented navigation between Home, History, Statistics, and Settings.
- Connected the Dashboard's recent calculations with the user's saved history records.

## 4. Current Functional Status

| Feature | Status |
|---|---|
| User Registration | Implemented |
| User Login | Implemented |
| Forgot Password | Implemented |
| Persistent Authentication | Implemented |
| Logout | Implemented |
| Barcode Scanner | Implemented |
| Product Information Lookup | API testing completed |
| Product Details | Implemented |
| Discount Calculator | Implemented |
| Firestore Integration | Implemented |
| Save Calculation | Implemented |
| Calculation History | Implemented |
| Dashboard | Implemented |
| Recent Calculations | Implemented |
| Statistics Screen | Initial UI implemented; dynamic integration pending |
| Settings Screen | Initial UI implemented; remaining enhancements pending |

## 5. Upcoming Implementation

**Planned Development: December 2026**

### Statistics Screen
- Integrate real calculation records from Firestore.
- Implement a six-week savings overview.
- Implement discount distribution based on saved calculations.
- Implement weekly calculation activity.
- Replace static chart values with dynamic data.

### Settings Screen
- Complete remaining settings functionality.
- Review profile and account-related interactions.
- Verify logout and account settings workflows.

### Final Refinements
- UI consistency and spacing adjustments.
- Functional testing and bug fixes.
- Navigation and interaction improvements.
- Final application validation.

### Marketing and Presentation
- Create application graphics and visual assets.
- Develop promotional materials.
- Produce a promotional video for PriceWise.

## 6. Data Management Approach

PriceWise uses Firebase Authentication for user identity and Cloud Firestore for storing user-specific calculation records.

Only calculations explicitly saved by the user are stored in calculation history. Dashboard recent calculations, History, and planned Statistics functionality use the same Firestore records to maintain consistency across the application.

## 7. Project Objective

The objective of PriceWise is to provide a simple and reliable shopping companion that enables users to understand product discounts, calculate final prices, track calculated savings, and review their shopping-related calculations through a centralized mobile application.

**Development Milestone:** Core application functionality, authentication, barcode scanning, discount calculations, Firestore persistence, calculation history, and Dashboard integration have been implemented. The next development phase focuses on completing Statistics and Settings, followed by refinement and promotional asset creation.
