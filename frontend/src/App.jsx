import React, { Suspense, lazy, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { useDynamicHead } from './hooks/useDynamicHead';

import MainLayout from './components/layout/MainLayout';
import AdminLayout from './components/layout/AdminLayout';
import SettingsLayout from './components/layout/SettingsLayout';
import MaintenancePage from './components/shared/MaintenancePage';
import SmoothScroll from './animations/SmoothScroll';

// Auth Pages
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const AdminSetup = lazy(() => import('./pages/AdminSetup'));

// Public Pages
const DynamicPage = lazy(() => import('./pages/DynamicPage'));
const PreviewPage = lazy(() => import('./pages/PreviewPage')); 
const NatureHomePreview = lazy(() => import('./pages/NatureHomePreview'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const FAQ = lazy(() => import('./pages/FAQ'));
const ShopComingSoon = lazy(() => import('./pages/ShopComingSoon'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
const PrakritiActivityPage = lazy(() => import('./pages/PrakritiActivityPage'));

// Admin Pages
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const ActivityEditor = lazy(() => import('./pages/admin/activities/ActivityEditor'));
const WorkshopList = lazy(() => import('./pages/admin/workshops/WorkshopList'));
const WorkshopEditor = lazy(() => import('./pages/admin/workshops/WorkshopEditor'));
const MegaMenuCustomization = lazy(() => import('./pages/admin/MegaMenuCustomization'));
const KnowledgeSettings = lazy(() => import('./pages/admin/knowledge/KnowledgeSettings'));
const NcHomeCustomization = lazy(() => import('./pages/admin/NcHomeCustomization'));
const AboutCustomization = lazy(() => import('./pages/admin/AboutCustomization'));
const MandalaCustomization = lazy(() => import('./pages/admin/MandalaCustomization'));
const ContactPageCustomization = lazy(() => import('./pages/admin/ContactPageCustomization'));
const ContactRoutingSettings = lazy(() => import('./pages/admin/settings/ContactRoutingSettings'));
const PageList = lazy(() => import('./pages/admin/pages/PageList'));
const PageEditor = lazy(() => import('./pages/admin/pages/PageEditor'));
const ProjectList = lazy(() => import('./pages/admin/projects/ProjectList'));
const FaqManager = lazy(() => import('./pages/admin/faq/FaqManager'));
const ProjectEditor = lazy(() => import('./pages/admin/projects/ProjectEditor'));
const BlogList = lazy(() => import('./pages/admin/blogs/BlogList'));
const BlogEditor = lazy(() => import('./pages/admin/blogs/BlogEditor'));
const TaxonomyManager = lazy(() => import('./pages/admin/blogs/TaxonomyManager'));
const GeneralSettings = lazy(() => import('./pages/admin/settings/GeneralSettings'));
const CmsSettings = lazy(() => import('./pages/admin/settings/CmsSettings'));
const WhatsAppSettings = lazy(() => import('./pages/admin/settings/WhatsAppSettings'));
const HeaderMenuBuilder = lazy(() => import('./pages/admin/settings/HeaderMenuBuilder'));
const FooterSettings = lazy(() => import('./pages/admin/settings/FooterSettings'));
const SystemStateSettings = lazy(() => import('./pages/admin/settings/SystemStateSettings'));
const RolesList = lazy(() => import('./pages/admin/roles/RolesList'));
const RoleEditor = lazy(() => import('./pages/admin/roles/RoleEditor'));
const UsersList = lazy(() => import('./pages/admin/users/UsersList'));
const MediaLibrary = lazy(() => import('./pages/admin/media/MediaLibrary'));
const DynamicFormInbox = lazy(() => import('./components/dynamic-forms/DynamicFormInbox'));
const FormBuilder = lazy(() => import('./components/dynamic-forms/builder/FormBuilder'));
const FormList = lazy(() => import('./components/dynamic-forms/FormList'));
const FormEntriesDashboard = lazy(() => import('./components/dynamic-forms/FormEntriesDashboard'));

const GlobalSuspenseFallback = () => (
  <div className="min-h-[80vh] w-full flex items-center justify-center bg-[#fafafa]">
    <div className="w-10 h-10 border-4 border-zinc-200 border-t-[#3B82F6] rounded-full animate-spin"></div>
  </div>
);

function App() {
  useDynamicHead();
  const [maintenanceData, setMaintenanceData] = useState(null);

  useEffect(() => {
    const handleMaintenance = (e) => {
      const currentPath = window.location.pathname;

      if (
        !currentPath.startsWith('/admin') &&
        !currentPath.startsWith('/login') &&
        !currentPath.startsWith('/admin-setup')
      ) {
        setMaintenanceData(e.detail?.meta);
      }
    };

    window.addEventListener('system:maintenance', handleMaintenance);
    return () => window.removeEventListener('system:maintenance', handleMaintenance);
  }, []);

  // If maintenance mode is active, render ONLY the maintenance page
  if (maintenanceData) {
    return <MaintenancePage data={maintenanceData} />;
  }

  return (
    <HelmetProvider>
      <BrowserRouter>
        <SmoothScroll />
        <Suspense fallback={<GlobalSuspenseFallback />}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/admin-setup" element={<AdminSetup />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="prakriti-activities" element={<Navigate to="/admin/prakriti-activities/field-trips" replace />} />
              <Route path="prakriti-activities/:activityKey" element={<ActivityEditor />} />
              <Route path="workshops" element={<WorkshopList />} />
              <Route path="workshops/create" element={<WorkshopEditor />} />
              <Route path="workshops/edit/:id" element={<WorkshopEditor />} />
              <Route path="home-customization" element={<NcHomeCustomization />} />
              <Route path="mega-menu" element={<MegaMenuCustomization />} />
              <Route path="knowledge" element={<KnowledgeSettings />} />
              <Route path="about-customization" element={<AboutCustomization />} />
              <Route path="mandala-customization" element={<MandalaCustomization />} />
              <Route path="contact-customization" element={<ContactPageCustomization />} />
              <Route path="pages" element={<PageList />} />
              <Route path="pages/create" element={<PageEditor />} />
              <Route path="pages/edit/:id" element={<PageEditor />} />
              <Route path="site-pages" element={<PageList />} />
              <Route path="site-pages/create" element={<PageEditor />} />
              <Route path="site-pages/edit/:id" element={<PageEditor />} />
              <Route path="services" element={<PageList />} />
              <Route path="services/create" element={<PageEditor />} />
              <Route path="services/edit/:id" element={<PageEditor />} />

              <Route path="projects" element={<ProjectList />} />
              <Route path="faqs" element={<FaqManager />} />
              <Route path="projects/create" element={<ProjectEditor />} />
              <Route path="projects/edit/:id" element={<ProjectEditor />} />
              <Route path="blogs" element={<BlogList />} />
              <Route path="blogs/create" element={<BlogEditor />} />
              <Route path="blogs/edit/:id" element={<BlogEditor />} />
              <Route path="blogs/taxonomies" element={<TaxonomyManager />} />
              <Route path="media" element={<MediaLibrary />} />
              <Route path="forms" element={<FormList />} />
              <Route path="forms/lead-routing" element={<ContactRoutingSettings />} />
              <Route path="settings/contact-routing" element={<Navigate to="/admin/forms/lead-routing" replace />} />
              <Route path="forms/create" element={<FormBuilder />} />
              <Route path="forms/edit/:id" element={<FormBuilder />} />
              <Route path="forms/entries" element={<FormEntriesDashboard />} />
              <Route path="forms/:id/submissions" element={
                <React.Suspense fallback={<GlobalSuspenseFallback />}>
                  <DynamicFormInbox />
                </React.Suspense>
              } />

              <Route path="settings" element={<SettingsLayout />}>
                <Route path="general" element={<GeneralSettings />} />
                <Route path="menu-builder" element={<HeaderMenuBuilder />} />
                <Route path="footer" element={<FooterSettings />} />
                <Route path="users" element={<UsersList />} />
                <Route path="roles" element={<RolesList />} />
                <Route path="roles/create" element={<RoleEditor />} />
                <Route path="roles/edit/:id" element={<RoleEditor />} />
                <Route path="cms" element={<CmsSettings />} />
                <Route path="whatsapp" element={<WhatsAppSettings />} />
                <Route path="system" element={<SystemStateSettings />} />

              </Route>
            </Route>

            <Route path="/" element={<NatureHomePreview />} />
            
            <Route path="/projects" element={<Projects />} />
            <Route path="/project-detail" element={<ProjectDetail />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />

            {/* Public Routes INSIDE MainLayout */}
            <Route path="/faq" element={<MainLayout><FAQ /></MainLayout>} />
            <Route path="/faqs" element={<Navigate to="/faq" replace />} />
            <Route path="/shop" element={<ShopComingSoon />} />
            <Route path="/store" element={<Navigate to="/shop" replace />} />
            <Route element={<MainLayout />}>
              <Route path="/prakriti-lab/activities/:activitySlug" element={<PrakritiActivityPage />} />
              <Route path="/preview/:token" element={<PreviewPage />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogDetail />} />
              <Route path="/services" element={<ServicePage />} />
              <Route path="/services/:slug" element={<ServicePage />} />
            </Route>

            {/* Dynamic Catch-All Route (Controls its own layout inside) */}
            <Route path="/*" element={<DynamicPage />} />

          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
