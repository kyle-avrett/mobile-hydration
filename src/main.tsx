import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'

import '~/main.css'
import AtlasLayout from '~/layouts/AtlasLayout'
import FlowsPage from '~/pages/FlowsPage'
import IntegrationsPage from '~/pages/IntegrationsPage'
import MapPage from '~/pages/MapPage'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route element={<AtlasLayout />}>
                    <Route index element={<MapPage />} />
                    <Route path="integrations" element={<IntegrationsPage />} />
                    <Route path="flows" element={<FlowsPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    </StrictMode>,
)
