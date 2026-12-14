import { Navigate, Route, Routes } from "react-router-dom";

import ToastProvider from "./components/common/ToastProvider";
import ActivityProvider from "./components/common/ActivityProvider";
import MainLayout from "./components/layouts/MainLayout";

import { tabConfig } from "./utils/tabConfig";

function App() {
    return (
        <ToastProvider>
            <ActivityProvider>
                <Routes>
                    <Route element={<MainLayout />}>
                        <Route
                            index
                            element={<Navigate to="/dashboard" replace />}
                        />

                        {Object.entries(tabConfig).map(([key, config]) => (
                            <Route
                                key={key}
                                path={config.hasDetails ? `${config.path}/:itemId?` : config.path}
                                element={
                                    <config.component
                                        activeTab={key}
                                        {...(config.props || {})}
                                    />
                                }
                            />
                        ))}
                    </Route>
                </Routes>
            </ActivityProvider>
        </ToastProvider>
    );
}

export default App;