// Unified Dashboard combining Students, Teachers, and Courses
import { useState } from 'react';
import Dashboard from './Dashboard';
import Students from './Students';
import Teachers from './Teachers';
import Courses from './Courses';
import './UnifiedDashboard.css';

const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'students', label: 'Students' },
    { id: 'teachers', label: 'Teachers' },
    { id: 'courses', label: 'Courses' },
];

const UnifiedDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return <Dashboard />;
            case 'students':
                return <Students />;
            case 'teachers':
                return <Teachers />;
            case 'courses':
                return <Courses />;
            default:
                return null;
        }
    };

    return (
        <div className="unified-dashboard">
            <div className="tab-bar">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div className="tab-content">{renderContent()}</div>
        </div>
    );
};

export default UnifiedDashboard;
