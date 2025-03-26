import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import CustomRoutes from './route';
import ErrorBoundary from './error_boundary';

function App() {
  
  return (
    <>
      <ErrorBoundary>
        <CustomRoutes/>
      </ErrorBoundary>
    </>
  )
}

export default App
