# Student Extracurricular Achievement Management System

A modern web application for tracking and managing student extracurricular achievements, built with React.js.

## Features

### For Students
- Secure authentication (login/register)
- Dashboard with achievement statistics and notifications
- Submit new achievements with proof documents
- Track achievement approval status
- Manage personal profile information

### For Administrators
- Secure admin authentication
- Dashboard with system statistics and recent submissions
- Review, approve, or reject student achievements
- Generate reports and analytics on student participation
- Manage student accounts

## Technology Stack

- **Frontend**: React.js, CSS
- **State Management**: React Hooks (useState, useEffect)
- **Routing**: React Router v6
- **UI Design**: Custom CSS with responsive design

## Project Structure

```
src/
├── components/         # Reusable UI components
├── pages/              # Page components
├── styles/             # CSS stylesheets
├── assets/             # Static assets
├── App.jsx             # Main application component
└── main.jsx            # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory
   ```
   cd student-achievement-system
   ```

3. Install dependencies
   ```
   npm install
   ```

4. Start the development server
   ```
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

### PowerShell Execution Policy Note

If you encounter issues with PowerShell execution policy when running npm commands, you may need to adjust the execution policy:

1. Open PowerShell as Administrator
2. Run the following command:
   ```
   Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
   ```
3. Try running the npm commands again

## Usage

### Student Access

1. Register a new account or login with existing credentials
2. Navigate to the dashboard to view achievement statistics
3. Use the "Add Achievement" button to submit a new achievement
4. Check notifications for updates on achievement approvals

### Admin Access

1. Login using admin credentials at `/admin/login`
2. Review pending achievements from the dashboard
3. Approve or reject student submissions
4. Generate reports on student participation and achievement types

## Future Enhancements

- Real-time notifications using WebSockets
- Integration with university/college databases
- Mobile application version
- Advanced analytics and reporting features
- Document verification system

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- React.js team for the amazing framework
- All contributors to this project
