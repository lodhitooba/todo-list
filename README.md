# Todo List App

A simple, elegant React-based todo list application with date and time scheduling functionality.

## Features

- ✅ **Add Tasks**: Create new tasks with optional date and time scheduling
- ✏️ **Edit Tasks**: Modify existing tasks and their scheduled times
- 🗑️ **Delete Tasks**: Remove completed or unwanted tasks
- 📅 **Date/Time Picker**: Schedule tasks with an intuitive calendar interface
- ♿ **Accessible**: Full keyboard navigation and screen reader support
- 🎨 **Clean UI**: Modern, responsive design with visual feedback

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   cd todolist
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Start the development server:

   ```bash
   npm start
   ```
4. Open your browser and navigate to `http://localhost:3000`

## Usage

### Adding a Task

1. Type your task in the input field
2. (Optional) Click the calendar icon to set a date and time
3. Click the "+" button to add the task

### Editing a Task

1. Click the edit icon (pencil) next to any task
2. Modify the task text and/or date/time
3. Click "Update" to save changes

### Deleting a Task

1. Click the trash icon next to any task to remove it

### Calendar Features

- Click the calendar icon to open the date/time picker
- The calendar icon turns green when a date/time is selected
- Hover over the calendar icon to see the selected date/time in a tooltip
- Use keyboard navigation (Tab + Enter/Space) for accessibility

## Project Structure

```
todolist/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── TodoList.js      # Main todo list component
│   │   └── TodoList.css     # Styling for the todo list
│   ├── App.js               # Main app component
│   ├── App.css              # App-level styles
│   └── index.js             # Entry point
├── package.json
└── README.md
```

## Technologies Used

- **React** - Frontend framework
- **React Icons** - Icon library (FontAwesome icons)
- **CSS3** - Styling and responsive design
- **HTML5** - Semantic markup and datetime inputs

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

*Note: The native datetime picker appearance may vary between browsers.*

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Accessibility

This todo list app is built with accessibility in mind:

- Full keyboard navigation support
- Screen reader compatible
- ARIA labels and roles
- High contrast focus indicators
- Semantic HTML structure


---

Made with ❤️ using React
