# LoginSignup Component

A React component that recreates a Figma design for a food delivery app's login/signup screen.

## Features

- **Food Header Section**: Beautiful food imagery with Sanskrit text overlay "संरक्षण सार्द्धयम"
- **Dual Mode**: Toggle between Login and Signup modes
- **Form Validation**: Real-time validation for email and password fields
- **Google Sign-in**: Button for Google authentication (placeholder functionality)
- **Responsive Design**: Fully responsive across all device sizes
- **Modern UI**: Clean, modern interface with smooth animations

## Usage

```jsx
import LoginSignup from './components/LoginSignup';

function App() {
  return (
    <div>
      <LoginSignup />
    </div>
  );
}
```

## Demo

Visit `/demo` route to see the component in action.

## Features Implemented

### Visual Elements
- ✅ Food header with clay pot/bowl representations
- ✅ Sanskrit text overlay with proper styling
- ✅ Orange decorative shapes
- ✅ Clean white form section
- ✅ Proper icons for email and password fields

### Functionality
- ✅ Toggle between Login/Signup modes
- ✅ Form validation with error messages
- ✅ Input state management
- ✅ Responsive design
- ✅ Hover effects and animations
- ✅ Google sign-in button (placeholder)

### Form Validation
- Email format validation
- Password length validation (minimum 6 characters)
- Password confirmation matching (signup mode)
- Real-time error display
- Form submission handling

## Styling

The component uses CSS modules with:
- Flexbox layout
- CSS Grid for food items arrangement
- Smooth transitions and hover effects
- Mobile-first responsive design
- Custom color scheme matching the Figma design

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers
- Responsive design for all screen sizes
