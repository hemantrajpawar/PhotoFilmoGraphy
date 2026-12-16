import React from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from '@tanstack/react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { getRouter } from './router';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/instrument-sans';
import './index.css';
const router = getRouter();
createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={router.options.context.queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>
);
