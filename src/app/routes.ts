import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layout/RootLayout";
import { HomePage } from "./pages/HomePage";
import { TripPlanPage } from "./pages/TripPlanPage";
import { BrowsePage } from "./pages/BrowsePage";
import { DetailPage } from "./pages/DetailPage";
import { TripCartPage } from "./pages/TripCartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { ConfirmationPage } from "./pages/ConfirmationPage";
import { PackagesPage } from "./pages/PackagesPage";
import { PackageDetailPage } from "./pages/PackageDetailPage";
import { AdminDashboard } from "./pages/AdminDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "trip-plan", Component: TripPlanPage },
      { path: "browse", Component: BrowsePage },
      { path: "detail/:id", Component: DetailPage },
      { path: "cart", Component: TripCartPage },
      { path: "checkout", Component: CheckoutPage },
      { path: "confirmation", Component: ConfirmationPage },
      { path: "packages", Component: PackagesPage },
      { path: "packages/:id", Component: PackageDetailPage },
    ],
  },
  {
    path: "/admin",
    Component: AdminDashboard,
  },
]);
