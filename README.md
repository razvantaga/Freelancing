# Web Development Portfolio

A collection of web applications developed to demonstrate my skills in frontend and full-stack development. This repository brings together four independent projects, each designed around a different real-world use case.

The applications explore practical software development concepts such as component-based architecture, state management, CRUD operations, data persistence, authentication, authorization, responsive interfaces, reusable UI components, and database integration.

My main focus is not only building functional interfaces, but also understanding how applications are structured, how their features interact, and how to write maintainable and scalable code.

---

# Projects

## 1. Contract Management System

A contract management application designed to help businesses centralize, organize, and manage their contracts through a structured interface.

The application provides a dedicated workspace where users can create contracts, update existing information, manage associated documents, monitor activity, and access relevant information through a dashboard.

### Core Features

**Contract Management**
- Create new contracts through a multi-step form.
- Edit existing contracts and update their information.
- View contract details in a read-only mode.
- Delete contracts when permitted by the user's role.
- Organize contract information into structured sections.
- Associate documents and files with individual contracts.

**Search, Filtering & Organization**
- Search contracts using relevant information.
- Filter contracts based on available criteria, such as status and type.
- Sort contract records.
- Navigate through contract listings using pagination.

**Multi-Step Contract Form**

The contract creation and editing process is divided into multiple steps using a reusable `WizardForm` component.

Each step handles a specific group of fields, making complex forms easier to navigate and maintain.

The form supports:
- Step-by-step navigation.
- Field validation.
- Previous and next navigation.
- Editing existing contract information.
- Read-only mode for viewing contract details.
- Document and file management.

**Dashboard**
- Overview of relevant contract statistics.
- Visual representation of contract-related information.
- Quick access to important application sections.
- Recent activity overview.

**Authentication & Authorization**
- User authentication powered by Supabase.
- Protected application routes.
- User profiles associated with authenticated accounts.
- Role-based permissions for different types of users.
- Account activation checks before granting access.

The application distinguishes between three application roles:

| Role | Permissions |
|---|---|
| Admin | View, create, edit and delete contracts |
| Manager | View, create and edit contracts |
| User | View and create contracts |

Permissions are handled through a centralized authorization utility, allowing the interface to display or restrict actions according to the authenticated user's role.

**Recent Activity**
- Records important actions performed within the application.
- Associates activity entries with authenticated users.
- Links activity records to contracts when relevant.
- Stores timestamps for chronological activity tracking.

### Technical Implementation

**Architecture & Framework**
- Next.js App Router for application routing and page organization.
- React components for reusable interface elements.
- Server Components and Client Components according to the interaction requirements.
- Server-side layouts for protecting application sections.

**Backend & Database**
- Supabase for authentication and database management.
- PostgreSQL for persistent application data.
- Relationships between authenticated users, profiles, contracts, and activity records.
- Row Level Security (RLS) policies for database-level access control.

**Application Logic**
- Server-side actions for contract operations.
- Reusable components for forms, tables, filters, and interface elements.
- Centralized permission checks.
- Validation and error handling for data operations.

**Data Persistence**
- Contract information is stored in the Supabase database.
- User profiles are linked to Supabase Auth accounts.
- Activity records are persisted in the database.

**Technologies:** Next.js, React, JavaScript, Supabase, PostgreSQL, Tailwind CSS.

---

## 2. Jobs Tracker

A job application tracking application designed to help users organize their job search and monitor the progress of each application throughout the recruitment process.

Instead of keeping track of opportunities through spreadsheets or scattered notes, users can manage their applications from a single interface and follow their progression through different recruitment stages.

### Core Features

**Application Management**
- Add new job applications.
- Edit existing application details.
- View complete application information.
- Delete applications.
- Store relevant information about each opportunity.

Each application contains information such as:
- Company name.
- Job position.
- Location.
- Salary expectations.
- Application source.
- Tags and additional notes.
- Current recruitment status.
- Next planned action.

**Kanban Board**

The main interface uses a Kanban-style board to organize applications according to their current recruitment stage.

The available stages are:
- Applied
- Interviewing
- Offer
- Rejected

Users can move applications between stages, allowing them to visualize the progress of their job search.

When an application changes its stage, the application updates relevant tracking information, including:
- Current stage.
- Date when the new stage started.
- Number of days spent in the current stage.
- Last updated timestamp.
- Activity history.

**Search, Filtering & Sorting**
- Search applications by relevant information.
- Filter applications based on their status.
- Organize applications using sorting options.
- Quickly find specific opportunities.

**Application Activity History**

Each application maintains a history of relevant changes.

The activity tracking system records events such as:
- Application creation.
- Status changes.
- Application updates.
- Relevant modifications to application information.

This provides a chronological overview of the application's progress.

**Dashboard Statistics**

The dashboard provides an overview of the user's recruitment activity, including:
- Total active applications.
- Applications currently in the interviewing stage.
- Received offers.
- Application response rate.

**Notifications & User Feedback**
- Toast messages for successful or unsuccessful operations.
- Confirmation dialogs before destructive actions.
- Feedback for important application interactions.

**Calendar (Planned Extension)**

The project also includes a planned calendar view for organizing upcoming interviews and other recruitment-related events.

### Technical Implementation

**Architecture**
- React-based component architecture.
- Reusable components for application cards, forms, dialogs, filters, and navigation.
- Separate components for the Kanban board and application details.
- State-driven interface updates.

**State Management**
- React `useState` for managing application data and interface state.
- React `useEffect` for synchronizing application data with browser storage.
- Controlled forms for creating and editing applications.
- State updates when applications move between recruitment stages.

**Data Persistence**
- Local Storage is used to persist application data in the browser.
- Application information remains available after refreshing the page.
- Changes are synchronized with the stored data.

**Business Logic**
- Automatic updates to stage-related timestamps.
- Calculation of the number of days spent in a recruitment stage.
- Activity history generation.
- Dashboard statistics derived from application data.
- Search, filtering, and sorting logic.

**Technologies:** React, JavaScript, Tailwind CSS, Local Storage.

---

## 3. CRM Dashboard

A Customer Relationship Management interface designed to provide businesses with a centralized overview of their customers and financial operations.

The application focuses on organizing business information into dedicated sections, making it easier to navigate between customers, invoices, payments, expenses, and reports.

The current implementation focuses primarily on the frontend architecture and user interface, providing a foundation for future integration with a backend and persistent database.

### Core Features

**Dashboard**
- Overview of relevant business statistics.
- Summary cards for important metrics.
- Data visualization through charts.
- Quick access to important application sections.

**Clients Management**
- Dedicated interface for organizing customer information.
- Structured client listings.
- Search and filtering interface.
- Pagination for navigating through client records.

**Invoices**
- Dedicated section for invoice management.
- Organized invoice listings.
- Invoice-related information displayed in a structured format.
- Interface prepared for future invoice creation and editing workflows.

**Payments**
- Dedicated section for tracking payment information.
- Organized payment records.
- Overview of payment-related data.

**Expenses**
- Dedicated interface for organizing business expenses.
- Structured expense information.
- Overview of expense-related metrics.

**Reports**
- Reporting section designed to provide an overview of business performance.
- Data visualization and structured information.
- Foundation for more advanced reporting functionality.

**Settings**
- Dedicated area for application configuration.
- Interface organized around different settings categories.

### Technical Implementation

**Architecture**
- React-based application structure.
- Reusable components for common interface elements.
- Separation between shared components and page-specific components.
- Centralized navigation managed through React state.

**Reusable UI Components**

The interface uses reusable components to maintain consistency and reduce duplicated code.

Examples include:
- `Sidebar` for application navigation.
- `Topbar` for the main application header.
- `TabTitle` for consistent page headings.
- `StatsRow` for displaying dashboard statistics.
- `Pagination` for reusable pagination controls.
- `Button` for consistent button styling and behavior.

**Navigation & State**
- React `useState` for managing navigation and interface state.
- React Router for application routing and nested layouts.
- Shared layout components for consistent navigation across pages.

**Data Layer**
- Static JavaScript data structures are currently used to populate the interface.
- The structure is designed to support future integration with an API and database.
- Business entities are organized around dedicated application sections.

**UI & Styling**
- Tailwind CSS for responsive styling.
- Reusable styling patterns.
- Dark mode support.
- Consistent spacing, typography, and interface elements.

**Technologies:** React, JavaScript, React Router, Tailwind CSS.

---

## 4. Personalized Shop

A customizable e-commerce application designed around the concept of selling personalized products.

The project aims to provide a complete shopping experience, from browsing products and exploring categories to managing a shopping cart and eventually processing orders.

The application is being developed with a Laravel backend and a React frontend, with the goal of creating a flexible structure that can support both the customer-facing storefront and an administrative dashboard.

### Core Features

**Storefront**

The customer-facing section is designed to provide a complete and intuitive shopping experience.

It includes:
- Homepage with promotional and informational sections.
- Product and category browsing.
- Product detail pages.
- Shopping cart interface.
- About page.
- Contact page.
- FAQ section.
- Blog listing and article pages.
- Authentication interfaces, including login and registration.
- Responsive layouts for different screen sizes.

**Product Catalog**
- Structured product information.
- Product categories.
- Product presentation and imagery.
- Foundation for product customization options.
- Reusable product-related UI components.

**Shopping Cart**
- Dedicated cart interface.
- Structured presentation of selected products.
- Foundation for quantity management and order calculation.

**Administrative Dashboard**

The project also includes a separate administrative area intended to provide tools for managing the store.

The dashboard is being approached as an independent part of the application, with its own navigation, layouts, and reusable components.

Its planned responsibilities include:
- Product management.
- Category management.
- Order management.
- Customer management.
- Store configuration.
- Overview of store activity.

### Technical Implementation

**Backend**
- Laravel for backend application logic.
- MVC architecture for organizing application responsibilities.
- MySQL as the intended relational database.
- Laravel routing and controllers for handling application requests.

**Frontend**
- React with JSX.
- Component-based architecture.
- Reusable common components such as `Header` and `Footer`.
- Separation between shared components, UI components, and page-specific components.
- Tailwind CSS for styling and responsive layouts.

**Application Structure**

The frontend is organized around reusable components and independent pages.

The intended structure separates:
- `components/common/` – shared elements used across multiple pages.
- `components/ui/` – reusable interface elements.
- Page-specific components – components used only within a particular page.
- `pages/` – application pages and their composition.

**Development Approach**
- Start with the storefront and establish a consistent design system.
- Convert existing HTML templates into reusable React components.
- Separate repeated interface elements from page-specific content.
- Build the administrative dashboard using the same architectural principles.
- Gradually connect the frontend to Laravel backend functionality and the database.

**Technologies:** Laravel, PHP, React, JavaScript, MySQL, Tailwind CSS.

---

# Development Focus

Across these projects, I focus on developing practical skills and applying software engineering concepts that are relevant to real-world applications.

Some of the main areas explored throughout this repository include:

- Component-based architecture.
- Reusable UI components.
- React hooks and state management.
- Client-side and server-side rendering concepts.
- CRUD operations and application workflows.
- Form handling and validation.
- Search, filtering, sorting, and pagination.
- Data persistence and database integration.
- Authentication and authorization.
- Role-based access control.
- Responsive web design.
- API and backend integration.
- Application structure and maintainability.

# Repository Status

Each project is developed independently and has its own implementation scope and development status.

Some applications already include database integration and authentication, while others currently focus on frontend functionality, interface architecture, and browser-based data persistence.

The repository is continuously evolving as I improve existing features, refactor code, explore new technologies, and develop more complete application workflows.
