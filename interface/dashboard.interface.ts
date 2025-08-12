export interface WeatherData {
    date: string;
    maxTemp: number;
    minTemp: number;
    meanTemp: number;
    maxApparentTemp: number;
    minApparentTemp: number;
    meanApparentTemp: number;
}

export interface FormData {
    latitude: string;
    longitude: string;
    startDate: string;
    endDate: string;
}

export interface ValidationErrors {
    latitude?: string;
    longitude?: string;
    startDate?: string;
    endDate?: string;
}