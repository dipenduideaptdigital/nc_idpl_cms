import React, { Suspense, lazy, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { useDynamicHead } from './hooks/useDynamicHead';

import MainLayout from './components/layout/MainLayout';
import AdminLayout from './components/layout/AdminLayout';
import SettingsLayout from './components/layout/SettingsLayout';
import RequirePermission from './components/shared/RequirePermission';
import MaintenancePage from './components/shared/MaintenancePage';
import SmoothScroll from './animations/SmoothScroll';
import SnowfallProvider from './features/snowfall/SnowfallProvider';
import { normalizeKnowledgePath } from './utils/knowledgeRoutes';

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
const ShopComingSoonCustomization = lazy(() => import('./pages/admin/ShopComingSoonCustomization'));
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

function LegacyBlogRedirect() {
  const { pathname, search, hash, state } = useLocation();
  return <Navigate to={{ pathname: normalizeKnowledgePath(pathname), search, hash }} state={state} replace />;
}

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
      <SnowfallProvider>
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
              <Route path="dashboard" element={<RequirePermission superAdminOnly><Dashboard /></RequirePermission>} />
              <Route path="prakriti-activities" element={<Navigate to="/admin/prakriti-activities/field-trips" replace />} />
              <Route path="prakriti-activities/:activityKey" element={<RequirePermission allOf={['page.view', 'page.edit', 'page.publish']}><ActivityEditor /></RequirePermission>} />
              <Route path="workshops" element={<RequirePermission permission="page.view"><WorkshopList /></RequirePermission>} />
              <Route path="workshops/create" element={<RequirePermission permission="page.create"><WorkshopEditor /></RequirePermission>} />
              <Route path="workshops/edit/:id" element={<RequirePermission allOf={['page.view', 'page.edit']}><WorkshopEditor /></RequirePermission>} />
              <Route path="home-customization" element={<RequirePermission permission="page.edit"><NcHomeCustomization /></RequirePermission>} />
              <Route path="mega-menu" element={<RequirePermission permission="page.edit"><MegaMenuCustomization /></RequirePermission>} />
              <Route path="knowledge" element={<RequirePermission permission="page.edit"><KnowledgeSettings /></RequirePermission>} />
              <Route path="store-coming-soon" element={<RequirePermission permission="page.edit"><ShopComingSoonCustomization /></RequirePermission>} />
              <Route path="about-customization" element={<RequirePermission permission="page.edit"><AboutCustomization /></RequirePermission>} />
              <Route path="mandala-customization" element={<RequirePermission permission="page.edit"><MandalaCustomization /></RequirePermission>} />
              <Route path="contact-customization" element={<RequirePermission permission="page.edit"><ContactPageCustomization /></RequirePermission>} />
              <Route path="pages" element={<RequirePermission permission="page.view"><PageList /></RequirePermission>} />
              <Route path="pages/create" element={<RequirePermission permission="page.create"><PageEditor /></RequirePermission>} />
              <Route path="pages/edit/:id" element={<RequirePermission allOf={['page.view', 'page.edit']}><PageEditor /></RequirePermission>} />
              <Route path="site-pages" element={<RequirePermission permission="page.view"><PageList /></RequirePermission>} />
              <Route path="site-pages/create" element={<RequirePermission permission="page.create"><PageEditor /></RequirePermission>} />
              <Route path="site-pages/edit/:id" element={<RequirePermission allOf={['page.view', 'page.edit']}><PageEditor /></RequirePermission>} />
              <Route path="services" element={<RequirePermission permission="page.view"><PageList /></RequirePermission>} />
              <Route path="services/create" element={<RequirePermission permission="page.create"><PageEditor /></RequirePermission>} />
              <Route path="services/edit/:id" element={<RequirePermission allOf={['page.view', 'page.edit']}><PageEditor /></RequirePermission>} />

              <Route path="projects" element={<RequirePermission permission="project.view"><ProjectList /></RequirePermission>} />
              <Route path="faqs" element={<RequirePermission permission="faq.view"><FaqManager /></RequirePermission>} />
              <Route path="projects/create" element={<RequirePermission permission="project.create"><ProjectEditor /></RequirePermission>} />
              <Route path="projects/edit/:id" element={<RequirePermission allOf={['project.view', 'project.edit']}><ProjectEditor /></RequirePermission>} />
              <Route path="blogs" element={<RequirePermission permission="blog.view"><BlogList /></RequirePermission>} />
              <Route path="blogs/create" element={<RequirePermission permission="blog.create"><BlogEditor /></RequirePermission>} />
              <Route path="blogs/edit/:id" element={<RequirePermission permission="blog.view" anyOf={['blog.edit', 'blog.create']}><BlogEditor /></RequirePermission>} />
              <Route path="blogs/taxonomies" element={<RequirePermission permission="taxonomy.view"><TaxonomyManager /></RequirePermission>} />
              <Route path="media" element={<RequirePermission permission="media.view"><MediaLibrary /></RequirePermission>} />
              <Route path="forms" element={<RequirePermission permission="form.view"><FormList /></RequirePermission>} />
              <Route path="forms/lead-routing" element={<RequirePermission permission="settings.manage"><ContactRoutingSettings /></RequirePermission>} />
              <Route path="settings/contact-routing" element={<Navigate to="/admin/forms/lead-routing" replace />} />
              <Route path="forms/create" element={<RequirePermission permission="form.create"><FormBuilder /></RequirePermission>} />
              <Route path="forms/edit/:id" element={<RequirePermission allOf={['form.view', 'form.edit']}><FormBuilder /></RequirePermission>} />
              <Route path="forms/entries" element={<RequirePermission permission="form.submission.view"><FormEntriesDashboard /></RequirePermission>} />
              <Route path="forms/:id/submissions" element={
                <RequirePermission permission="form.submission.view">
                  <React.Suspense fallback={<GlobalSuspenseFallback />}>
                    <DynamicFormInbox />
                  </React.Suspense>
                </RequirePermission>
              } />

              <Route path="settings" element={<SettingsLayout />}>
                <Route path="general" element={<RequirePermission permission="settings.manage"><GeneralSettings /></RequirePermission>} />
                <Route path="menu-builder" element={<RequirePermission permission="settings.manage"><HeaderMenuBuilder /></RequirePermission>} />
                <Route path="footer" element={<RequirePermission permission="settings.manage"><FooterSettings /></RequirePermission>} />
                <Route path="users" element={<RequirePermission permission="user.view"><UsersList /></RequirePermission>} />
                <Route path="roles" element={<RequirePermission permission="role.view"><RolesList /></RequirePermission>} />
                <Route path="roles/create" element={<RequirePermission allOf={['role.view', 'role.create']}><RoleEditor /></RequirePermission>} />
                <Route path="roles/edit/:id" element={<RequirePermission allOf={['role.view', 'role.edit']}><RoleEditor /></RequirePermission>} />
                <Route path="cms" element={<RequirePermission permission="settings.manage"><CmsSettings /></RequirePermission>} />
                <Route path="whatsapp" element={<RequirePermission permission="settings.manage"><WhatsAppSettings /></RequirePermission>} />
                <Route path="system" element={<RequirePermission superAdminOnly><SystemStateSettings /></RequirePermission>} />

              </Route>
            </Route>

            <Route path="/" element={<NatureHomePreview />} />
            
            <Route path="/projects" element={<Projects />} />
            <Route path="/project-detail" element={<ProjectDetail />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />

            {/* Public Routes INSIDE MainLayout */}
            <Route path="/faq" element={<MainLayout><FAQ /></MainLayout>} />
            <Route path="/faqs" element={<Navigate to="/faq" replace />} />
            <Route path="/store" element={<ShopComingSoon />} />
            <Route path="/shop" element={<Navigate to="/store" replace />} />
            <Route element={<MainLayout />}>
              <Route path="/prakriti-lab/activities/:activitySlug" element={<PrakritiActivityPage />} />
              <Route path="/preview/:token" element={<PreviewPage />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/knowledge" element={<Blog />} />
              <Route path="/knowledge/:slug" element={<BlogDetail />} />
              <Route path="/blog" element={<LegacyBlogRedirect />} />
              <Route path="/blog/:slug" element={<LegacyBlogRedirect />} />
              <Route path="/services" element={<ServicePage />} />
              <Route path="/services/:slug" element={<ServicePage />} />
            </Route>

            {/* Dynamic Catch-All Route (Controls its own layout inside) */}
            <Route path="/*" element={<DynamicPage />} />

          </Routes>
        </Suspense>
      </BrowserRouter>
      </SnowfallProvider>
    </HelmetProvider>
  );
}

export default App;
