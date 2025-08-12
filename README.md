# Weatherify

Weatherify is a web application that provides historical weather data for any location using the Open-Meteo API. Users can input latitude, longitude, and a date range (start and end dates) to retrieve and visualize historical weather information.

## Features

- **Historical Weather Data:** Fetches historical weather data using the [Open-Meteo API](https://open-meteo.com/).
- **Interactive Charts:** Displays weather data in an easy-to-understand visual format using Recharts.
- **Location-Based Search:** Users can specify the exact location using latitude and longitude.
- **Date Range Selection:** Allows users to select a start and end date for the historical data they wish to view.
- **Modern UI:** Built with Next.js and styled with Tailwind CSS for a clean and responsive user experience.

## Technologies Used

- **Framework:** [Next.js](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **UI Library:** [React](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Charting:** [Recharts](https://recharts.org/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Notifications:** [Sonner](https://sonner.emilkowal.ski/)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Make sure you have Node.js and npm installed on your machine.

- npm
  ```sh
  npm install npm@latest -g
  ```

### Installation

1.  Clone the repo
    ```sh
    git clone https://github.com/maulik6307/weatherify
    ```
2.  Install NPM packages
    ```sh
    npm install
    ```

### Running the Application

Run the development server:

```bash
npm run dev

Open http://localhost:3000 with your browser to see the result. You can start editing the page by modifying app/page.tsx. The page auto-updates as you edit the file.

Data Source

This project utilizes the Open-Meteo API for retrieving weather data. Open-Meteo is an open-source weather API that provides free access for non-commercial use, offering a wide range of global historical weather data.
```
