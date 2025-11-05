InsightPulse
Personal Analytics Dashboard for iOS

InsightPulse is an iOS app I built to explore how data and AI can help people understand their daily habits in a more meaningful way. 
It connects to user data from sources like HealthKit, Calendar, or Spotify and turns that information into clear visuals and simple insights. 
The goal isn’t to track everything you do, it’s to highlight patterns that actually matter for a more productive day and life for people.

Key Features: 
-> Syncs data from APIs (HealthKit, Calendar, Spotify, etc.)
-> Processes and stores data securely through a RESTful backend
-> Uses AI to generate daily summaries and personalized insights
-> Displays results using interactive SwiftUI charts and views
-> Allows offline access through Core Data caching
-> Includes user authentication with JWT and encrypted communication
-> Supports notifications and scheduling for daily reports

Tech Stack:
-> Frontend: Swift, SwiftUI, Core Data, Swift Charts
-> Backend: Node.js / Express, PostgreSQL or Firebase
-> AI / ML: OpenAI API or AWS Lambda
-> Architecture: MVVM, RESTful API design, Swift Concurrency 

Setup:
Clone the repository: -> git clone https://github.com/Ramanto231/InsightPulse.git
-> Open the project in Xcode (latest version).
-> Run on a simulator or device.

If you’re running the backend:
-> cd backend
-> npm install
-> npm start

You can adjust API endpoints or keys in the configuration file as needed.
