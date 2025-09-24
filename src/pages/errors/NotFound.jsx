import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FeastButton } from '../../components/FeastButton';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
            <h1 className="text-4xl font-bold text-red-600 mb-4">404</h1>
            <p className="text-xl mb-6">Page Not Found</p>

            <FeastButton
                onClick={() => navigate('/')}
                text="Go Home"
            />
        </div>
    );
};

export default NotFound;
