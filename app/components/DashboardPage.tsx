"use client";
import React, { useState } from 'react';
import { Cloud, Thermometer, Eye, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FormData, ValidationErrors, WeatherData } from '@/interface/dashboard.interface';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Navbar } from './Navbar';

const generateDummyData = (startDate: string, endDate: string): WeatherData[] => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const data: WeatherData[] = [];

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const baseTemp = 20 + Math.sin((d.getTime() / (1000 * 60 * 60 * 24)) * 0.1) * 10;
        data.push({
            date: d.toISOString().split('T')[0],
            maxTemp: Math.round((baseTemp + Math.random() * 10) * 10) / 10,
            minTemp: Math.round((baseTemp - Math.random() * 8) * 10) / 10,
            meanTemp: Math.round(baseTemp * 10) / 10,
            maxApparentTemp: Math.round((baseTemp + Math.random() * 12) * 10) / 10,
            minApparentTemp: Math.round((baseTemp - Math.random() * 10) * 10) / 10,
            meanApparentTemp: Math.round((baseTemp + Math.random() * 2) * 10) / 10,
        });
    }

    return data;
};

const DashboardPage = () => {
    const [darkMode, setDarkMode] = useState(false);
    const [formData, setFormData] = useState<FormData>({
        latitude: '',
        longitude: '',
        startDate: '',
        endDate: ''
    });
    const [errors, setErrors] = useState<ValidationErrors>({});
    const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [loading, setLoading] = useState(false);

    const validateForm = (): boolean => {
        const newErrors: ValidationErrors = {};

        const lat = parseFloat(formData.latitude);
        if (!formData.latitude) {
            newErrors.latitude = 'Latitude is required';
        } else if (isNaN(lat) || lat < -90 || lat > 90) {
            newErrors.latitude = 'Latitude must be between -90 and 90';
        }

        const lng = parseFloat(formData.longitude);
        if (!formData.longitude) {
            newErrors.longitude = 'Longitude is required';
        } else if (isNaN(lng) || lng < -180 || lng > 180) {
            newErrors.longitude = 'Longitude must be between -180 and 180';
        }

        if (!formData.startDate) {
            newErrors.startDate = 'Start date is required';
        }
        if (!formData.endDate) {
            newErrors.endDate = 'End date is required';
        }
        if (formData.startDate && formData.endDate && new Date(formData.startDate) > new Date(formData.endDate)) {
            newErrors.endDate = 'End date must be after start date';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;

        setLoading(true);
        setTimeout(() => {
            const data = generateDummyData(formData.startDate, formData.endDate);
            setWeatherData(data);
            setCurrentPage(1);
            setLoading(false);
        }, 1000);
    };

    const totalPages = Math.ceil(weatherData.length / rowsPerPage);
    const startIndex = (currentPage - 1) * rowsPerPage;
    const paginatedData = weatherData.slice(startIndex, startIndex + rowsPerPage);

    const toggleDarkMode = () => setDarkMode(!darkMode);

    return (
        <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} font-sans`}>
            <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
            <div className="max-w-7xl mx-auto p-6 space-y-8">
                <div className={`rounded-lg shadow-sm p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                    <div className="flex items-center space-x-2 mb-6">
                        <Search className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                        <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            Weather Data Parameters
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <Input
                            label="Latitude"
                            value={formData.latitude}
                            onChange={(value) => setFormData(prev => ({ ...prev, latitude: value }))}
                            placeholder="e.g., 52.52"
                            error={errors.latitude}
                            darkMode={darkMode}
                        />
                        <Input
                            label="Longitude"
                            value={formData.longitude}
                            onChange={(value) => setFormData(prev => ({ ...prev, longitude: value }))}
                            placeholder="e.g., 13.41"
                            error={errors.longitude}
                            darkMode={darkMode}
                        />
                        <Input
                            label="Start Date"
                            value={formData.startDate}
                            onChange={(value) => setFormData(prev => ({ ...prev, startDate: value }))}
                            type="date"
                            error={errors.startDate}
                            darkMode={darkMode}
                        />
                        <Input
                            label="End Date"
                            value={formData.endDate}
                            onChange={(value) => setFormData(prev => ({ ...prev, endDate: value }))}
                            type="date"
                            error={errors.endDate}
                            darkMode={darkMode}
                        />
                    </div>

                    <div className="mt-6">
                        <Button
                            onClick={handleSubmit}
                            disabled={loading}
                            darkMode={darkMode}
                        >
                            {loading ? 'Loading...' : 'Fetch Weather Data'}
                        </Button>
                    </div>
                </div>

                {/* Weather Data Display */}
                {weatherData.length > 0 && (
                    <>
                        {/* Charts */}
                        <div className={`rounded-lg shadow-sm p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                            <div className="flex items-center space-x-2 mb-6">
                                <Thermometer className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                                <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                    Temperature Trends
                                </h2>
                            </div>

                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={weatherData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
                                        <XAxis
                                            dataKey="date"
                                            stroke={darkMode ? '#9ca3af' : '#6b7280'}
                                            fontSize={12}
                                        />
                                        <YAxis
                                            stroke={darkMode ? '#9ca3af' : '#6b7280'}
                                            fontSize={12}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: darkMode ? '#374151' : '#ffffff',
                                                border: `1px solid ${darkMode ? '#4b5563' : '#e5e7eb'}`,
                                                borderRadius: '8px',
                                                color: darkMode ? '#ffffff' : '#000000'
                                            }}
                                        />
                                        <Legend />
                                        <Line type="monotone" dataKey="maxTemp" stroke="#ef4444" name="Max Temp (°C)" strokeWidth={2} />
                                        <Line type="monotone" dataKey="minTemp" stroke="#3b82f6" name="Min Temp (°C)" strokeWidth={2} />
                                        <Line type="monotone" dataKey="meanTemp" stroke="#10b981" name="Mean Temp (°C)" strokeWidth={2} />
                                        <Line type="monotone" dataKey="maxApparentTemp" stroke="#f59e0b" name="Max Apparent Temp (°C)" strokeWidth={1} strokeDasharray="5 5" />
                                        <Line type="monotone" dataKey="minApparentTemp" stroke="#8b5cf6" name="Min Apparent Temp (°C)" strokeWidth={1} strokeDasharray="5 5" />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Data Table */}
                        <div className={`rounded-lg shadow-sm p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center space-x-2">
                                    <Eye className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                                    <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                        Weather Data Table
                                    </h2>
                                </div>

                                <div className="flex items-center space-x-2">
                                    <label className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Rows per page:
                                    </label>
                                    <select
                                        value={rowsPerPage}
                                        onChange={(e) => {
                                            setRowsPerPage(Number(e.target.value));
                                            setCurrentPage(1);
                                        }}
                                        className={`px-3 py-1 border rounded-md text-sm ${darkMode
                                            ? 'bg-gray-700 border-gray-600 text-white'
                                            : 'bg-white border-gray-300 text-gray-900'
                                            }`}
                                    >
                                        <option value={10}>10</option>
                                        <option value={20}>20</option>
                                        <option value={50}>50</option>
                                    </select>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full table-auto">
                                    <thead>
                                        <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                                            <th className={`px-4 py-3 text-left text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</th>
                                            <th className={`px-4 py-3 text-left text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Max Temp (°C)</th>
                                            <th className={`px-4 py-3 text-left text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Min Temp (°C)</th>
                                            <th className={`px-4 py-3 text-left text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Mean Temp (°C)</th>
                                            <th className={`px-4 py-3 text-left text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Max Apparent (°C)</th>
                                            <th className={`px-4 py-3 text-left text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Min Apparent (°C)</th>
                                            <th className={`px-4 py-3 text-left text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Mean Apparent (°C)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginatedData.map((row, index) => (
                                            <tr key={row.date} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} hover:${darkMode ? 'bg-gray-700' : 'bg-gray-50'} transition-colors`}>
                                                <td className={`px-4 py-3 text-sm ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>{row.date}</td>
                                                <td className={`px-4 py-3 text-sm ${darkMode ? 'text-red-400' : 'text-red-600'} font-medium`}>{row.maxTemp}</td>
                                                <td className={`px-4 py-3 text-sm ${darkMode ? 'text-blue-400' : 'text-blue-600'} font-medium`}>{row.minTemp}</td>
                                                <td className={`px-4 py-3 text-sm ${darkMode ? 'text-green-400' : 'text-green-600'} font-medium`}>{row.meanTemp}</td>
                                                <td className={`px-4 py-3 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{row.maxApparentTemp}</td>
                                                <td className={`px-4 py-3 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{row.minApparentTemp}</td>
                                                <td className={`px-4 py-3 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{row.meanApparentTemp}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            <div className="flex items-center justify-between mt-6">
                                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                    Showing {startIndex + 1}-{Math.min(startIndex + rowsPerPage, weatherData.length)} of {weatherData.length} entries
                                </p>

                                <div className="flex items-center space-x-2">
                                    <Button
                                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                        disabled={currentPage === 1}
                                        variant="secondary"
                                        darkMode={darkMode}
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </Button>

                                    <span className={`px-3 py-1 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Page {currentPage} of {totalPages}
                                    </span>

                                    <Button
                                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                        disabled={currentPage === totalPages}
                                        variant="secondary"
                                        darkMode={darkMode}
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {/* Empty State */}
                {weatherData.length === 0 && !loading && (
                    <div className={`rounded-lg shadow-sm p-12 text-center ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                        <Cloud className={`h-16 w-16 mx-auto mb-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                        <h3 className={`text-lg font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            No Weather Data Yet
                        </h3>
                        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            Enter location coordinates and date range to fetch weather data
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DashboardPage;