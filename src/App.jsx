import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Lazy load pages
const RegisterParentComponent = React.lazy(
  () => import('./pages/register/RegisterParentComponent')
);
const NotFound = React.lazy(() => import('./pages/errors/NotFound'));

function App() {
  return (
    <Router>
      <Suspense fallback={<div className="p-4">Loading...</div>}>
        <Routes>
          <Route path="/" element={<RegisterParentComponent />} />

          {/* Catch-all 404 route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
