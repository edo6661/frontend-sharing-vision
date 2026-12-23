import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "../components/Layout";
import { AddArticlePage } from "../pages/AddArticlePage";
import { AllPostsPage } from "../pages/AllPostsPage";
import { EditArticlePage } from "../pages/EditArticlePage";
import { PreviewPage } from "../pages/PreviewPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<AllPostsPage />} />
        <Route path="/posts/new" element={<AddArticlePage />} />
        <Route path="/posts/:id/edit" element={<EditArticlePage />} />
        <Route path="/preview" element={<PreviewPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
