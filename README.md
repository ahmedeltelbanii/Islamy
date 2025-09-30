# Islamy

Islamy is a responsive web application designed to help Muslims with their daily religious practices. It provides accurate prayer times based on city and a comprehensive collection of Azkar (Islamic supplications) with interactive counters. The application features a clean user interface with support for both English and Arabic, as well as light and dark themes.

## Features

*   **Prayer Times**: Fetches and displays daily prayer times (Fajr, Dhuhr, Asr, Maghrib, Isha) for any city worldwide.
*   **Upcoming Prayer Highlight**: Automatically identifies and highlights the next upcoming prayer.
*   **Date Display**: Shows both Gregorian and Hijri dates.
*   **Azkar Collection**: Access a wide range of Azkar, including:
    *   Morning Azkar (أذكار الصباح)
    *   Evening Azkar (أذكار المساء)
    *   Waking Up Azkar (أذكار الاستيقاظ)
    *   Sleeping Azkar (أذكار النوم)
*   **Interactive Zikr Counter**: Each Zikr comes with a counter to help you keep track of your recitations. The counter can be easily reset.
*   **Multi-language Support**: Seamlessly switch between English and Arabic layouts.
*   **Theme Customization**: Choose between a light or dark appearance for comfortable reading.
*   **Persistent Settings**: Your language and theme preferences are saved locally for a consistent experience on your next visit.

## Technologies Used

*   **Frontend**: React, React Router, Redux
*   **Styling**: Bootstrap 5, CSS
*   **API Calls**: Axios
*   **Data Sources**:
    *   [Al Adhan API](https://aladhan.com/prayer-times-api) for prayer timings.
    *   [Time API](https://timeapi.io/) for city-specific current time.
    *   `json-server` to serve Azkar data from the local `azkar.json` file.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js and npm installed on your machine.

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/ahmedeltelbanii/Islamy.git
    ```

2.  **Navigate to the project directory:**
    ```sh
    cd Islamy
    ```

3.  **Install NPM packages:**
    ```sh
    npm install
    ```

4.  **Run the application:**
    This project requires two processes to run concurrently: the local data server for Azkar and the React development server.

    *   **In your first terminal**, start the `json-server` to provide the Azkar data:
        ```sh
        npm run serve
        ```
        This will host the `azkar.json` file at `http://localhost:3000`.

    *   **In a second terminal**, start the React application:
        ```sh
        npm start
        ```

5.  Open [http://localhost:3000](http://localhost:3000) (if your `react-scripts` selects a different port, use that one) to view it in your browser.

## Available Scripts

In the project directory, you can run:

*   `npm run serve`
    Starts the `json-server` to serve the `azkar.json` data.

*   `npm start`
    Runs the app in development mode.

*   `npm test`
    Launches the test runner in interactive watch mode.

*   `npm run build`
    Builds the app for production to the `build` folder. It correctly bundles React in production mode and optimizes the build for the best performance.

*   `npm run eject`
    **Note: this is a one-way operation. Once you `eject`, you can't go back!**
    This command will remove the single build dependency from your project and copy all configuration files and transitive dependencies (webpack, Babel, etc.) into your project, giving you full control.