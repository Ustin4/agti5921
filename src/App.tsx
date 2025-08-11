import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import FormPage from './FormPage';

const App: React.FC = () => {
    return (
        <Router>
            <div>
                <h1>Welcome</h1>
                <Link to="/form">
                    <button>FORM</button>
                </Link>
                <Routes>
                    <Route path="/form" element={<FormPage />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;