# LexaAdminDashboard

A modern React admin dashboard built with Vite, featuring Firebase push notifications, Redux state management, and a comprehensive component library.

## Features

- **Firebase Integration**: Complete push notification system with FCM
- **Redux State Management**: Centralized state with actions and reducers
- **Component Library**: Reusable UI components built with Tailwind CSS
- **Responsive Design**: Mobile-first approach with dark mode support
- **Authentication**: JWT-based auth with protected routes

## Quick Start

### Prerequisites

- Node.js 16+
- npm or yarn
- Firebase project with Cloud Messaging enabled

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/LexaAdminDashboard.git
cd LexaAdminDashboard
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your Firebase configuration
```

4. Start the development server:
```bash
npm run dev
```

## Firebase Setup

For detailed Firebase configuration and push notification implementation, see [FIREBASE_DOCUMENTATION.md](./FIREBASE_DOCUMENTATION.md).

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── atoms/          # Basic components (Button, Input, etc.)
│   ├── molecules/      # Composite components
│   └── organisms/      # Complex components
├── pages/              # Page components
├── services/           # API and external services
├── store/              # Redux store configuration
│   ├── action/         # Redux actions
│   └── reducer/        # Redux reducers
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
└── router/             # Routing configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Redux** - State management
- **Firebase** - Cloud Messaging and hosting
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.
