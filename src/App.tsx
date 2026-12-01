import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import { Layout } from './components/Layout'
import { PreviewProvider } from './components/Preview'
import { findTool, kitBySlug } from './data/catalogue'
import Home from './pages/Home'
import BookPage from './pages/BookPage'
import KitPage from './pages/KitPage'
import ToolsPage from './pages/ToolsPage'
import ToolPage from './pages/ToolPage'
import MethodPage from './pages/MethodPage'
import OrderPage from './pages/OrderPage'
import ReturnPage from './pages/ReturnPage'
import PrivacyPage from './pages/PrivacyPage'
import NotFoundPage from './pages/NotFoundPage'

const titles: Record<string, string> = {
  '/': 'Ressources Infrastructure SI',
  '/livre': 'Le livre Infrastructure SI',
  '/outils': 'Les 36 outils Infrastructure SI',
  '/methode': 'La méthode SAMA',
  '/commande': 'Commander les ressources SI',
  '/retour-commande': 'Retour après commande',
  '/confidentialite': 'Confidentialité',
}

function DocumentTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    let title = titles[pathname]
    if (pathname.startsWith('/outils/')) {
      const result = findTool(pathname.split('/').pop())
      title = result ? `${result.tool.id} — ${result.tool.title}` : 'Outil introuvable'
    }
    if (pathname.startsWith('/boites/')) {
      const kit = kitBySlug(pathname.split('/').pop())
      title = kit?.title ?? 'Boîte à outils'
    }
    document.title = `${title ?? 'Page introuvable'} | SAMA Solutions`
  }, [pathname])
  return null
}

export default function App() {
  return (
    <PreviewProvider>
      <DocumentTitle />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/livre" element={<BookPage />} />
          <Route path="/boites/:slug" element={<KitPage />} />
          <Route path="/outils" element={<ToolsPage />} />
          <Route path="/outils/:id" element={<ToolPage />} />
          <Route path="/methode" element={<MethodPage />} />
          <Route path="/commande" element={<OrderPage />} />
          <Route path="/retour-commande" element={<ReturnPage />} />
          <Route path="/confidentialite" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </PreviewProvider>
  )
}
