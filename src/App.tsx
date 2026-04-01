import { useMemo, type ComponentType } from 'react'
import { AnimatePresence } from 'framer-motion'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import { HelmetProvider } from 'react-helmet-async'
import { AppLayout } from './components/AppLayout'

type RouteModule = {
  default: ComponentType
}

const routeModules = import.meta.glob('./routes/*.tsx', { eager: true }) as Record<string, RouteModule>

function filePathToRoute(filePath: string) {
  const fileName = filePath.split('/').pop()?.replace('.tsx', '') ?? 'index'
  return fileName === 'index' ? '/' : `/${fileName}`
}

function AnimatedRoutes() {
  const location = useLocation()

  const discoveredRoutes = useMemo(
    () =>
      Object.entries(routeModules)
        .map(([filePath, module]) => ({
          path: filePathToRoute(filePath),
          Component: module.default,
        }))
        .sort((left, right) => left.path.localeCompare(right.path)),
    [],
  )

  return (
    <AppLayout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {discoveredRoutes.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </AppLayout>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </HelmetProvider>
  )
}
