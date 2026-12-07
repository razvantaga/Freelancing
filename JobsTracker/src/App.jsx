import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Dashboard from './Dashboard';
import { ThemeProvider } from './lib/ThemeProvider';
import { ApplicationsProvider } from './lib/ApplicationsProvider';

/**
 * App Component - Root of the component tree
 *
 * Wraps every page in the shared providers and defines the routes:
 * - ThemeProvider: light/dark theme (useTheme)
 * - ApplicationsProvider: job applications data, saving and undo (useApplications)
 * - "/": Home (Board and Calendar)
 * - "/dashboard": Dashboard (overview, analytics, applications table, activity)
 */
function App() {
    return (
        <ThemeProvider>
            <ApplicationsProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                    </Routes>
                </BrowserRouter>
            </ApplicationsProvider>
        </ThemeProvider>
    );
}

export default App;
