# AI Pre-Production Studio

## Overview
The AI Pre-Production Studio is a web application designed to assist filmmakers, podcasters, and writers in organizing their projects. It provides tools for research, transcription, script suggestions, and storyboarding, all in one unified platform.

## Features
- **Research Library**: Save articles, video links, and notes, and tag them to scenes or characters.
- **Transcription**: Upload audio/video files to receive accurate, timestamped transcripts.
- **Smart Script Editor**: Get AI-generated suggestions for dialogue and pacing.
- **Visual Storyboard**: Create and manage visual strips for your projects.
- **Collaboration Tools**: Comment threads, task assignments, and real-time updates.

## Project Structure
```
ai-preproduction-studio
├── public
│   ├── index.html          # Main HTML structure of the website
│   ├── css
│   │   └── styles.css      # CSS styles for the website
│   └── js
│       └── main.js         # Client-side JavaScript functionality
├── server
│   ├── index.js            # Entry point of the backend application
│   ├── routes
│   │   ├── projects.js     # Routes for project management
│   │   └── upload.js       # Route for handling file uploads
│   ├── controllers
│   │   └── projectsController.js # Logic for project-related requests
│   ├── models
│   │   └── Project.js      # Mongoose schema for Project model
│   └── utils
│       └── openaiClient.js  # Configuration for OpenAI client
├── .env.example             # Template for environment variables
├── .gitignore               # Files to be ignored by Git
├── package.json             # Project dependencies and scripts
├── nodemon.json             # Configuration for Nodemon
└── README.md                # Documentation for the project
```

## Setup Instructions
1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd ai-preproduction-studio
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Set up environment variables**:
   - Copy `.env.example` to `.env` and fill in the required values (e.g., MongoDB URI, OpenAI API key).

4. **Run the server**:
   ```
   npm run dev
   ```

5. **Access the application**:
   Open your browser and navigate to `http://localhost:5000`.

## Usage
- Use the web interface to create and manage projects.
- Upload audio/video files for transcription.
- Utilize the smart script editor for dialogue suggestions.
- Collaborate with team members through comments and tasks.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License.