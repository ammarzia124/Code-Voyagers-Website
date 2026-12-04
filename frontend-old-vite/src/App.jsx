import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from '@/context/ThemeContext'
import { ToastProvider } from '@/context/ToastContext'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageWrapper from '@/components/layout/PageWrapper'
import RouteFallback from '@/components/RouteFallback'
import Home from '@/pages/Home'
import {
  loadAbout,
  loadServices,
  loadServiceDetail,
  loadPortfolio,
  loadBlog,
  loadBlogPost,
  loadContact,
  loadNotFound,
} from '@/utils/routePreload'

const About = lazy(loadAbout)
const Services = lazy(loadServices)
const ServiceDetailPage = lazy(loadServiceDetail)
const PortfolioPage = lazy(loadPortfolio)
const Blog = lazy(loadBlog)
const BlogPostPage = lazy(loadBlogPost)
const Contact = lazy(loadContact)
const NotFoundPage = lazy(loadNotFound)

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Router>
          <div className="min-h-screen bg-base text-text-primary font-body">
            <Navbar />
            <PageWrapper>
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/services/:slug" element={<ServiceDetailPage />} />
                  <Route path="/portfolio" element={<PortfolioPage />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogPostPage />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </PageWrapper>
            <Footer />
          </div>
        </Router>
      </ToastProvider>
    </ThemeProvider>
  )
}