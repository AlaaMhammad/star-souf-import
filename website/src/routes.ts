import { createBrowserRouter } from "react-router";
import { LandingPage } from "./components/website/LandingPage";
import { BlogPage } from "./components/website/BlogPage";
import { BlogPost } from "./components/website/BlogPost";
import { ContactPage } from "./components/website/ContactPage";
import { AppLogin } from "./components/website/AppLogin";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/blog",
    Component: BlogPage,
  },
  {
    path: "/blog/:slug",
    Component: BlogPost,
  },
  {
    path: "/contact",
    Component: ContactPage,
  },
  {
    path: "/app",
    Component: AppLogin,
  },
]);
