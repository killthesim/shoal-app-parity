import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import './index.css';
import App from './App';



import { StackHandler, StackProvider, StackTheme } from "@stackframe/react";
import { Suspense } from "react";
import { stackClientApp } from "./stack.js";



function HandlerRoutes() {
  const location = useLocation();
  return (
    <StackHandler app={stackClientApp} location={location.pathname} fullPage />
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(


   <Suspense fallback={null}>
      <HashRouter>
        <StackProvider app={stackClientApp}>
          <StackTheme>
            <App />
          </StackTheme>
        </StackProvider>
      </HashRouter>
    </Suspense>

);