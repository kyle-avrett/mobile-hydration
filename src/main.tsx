import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'

import '~/main.css'
import Layout from '~/layouts/Layout'
import MapPage from '~/pages/MapPage'
import IntegrationsPage from '~/pages/IntegrationsPage'
import FlowsPage from '~/pages/FlowsPage'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route index element={<MapPage />} />
                    <Route path="integrations" element={<IntegrationsPage />} />
                    <Route path="flows" element={<FlowsPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    </StrictMode>,
)
