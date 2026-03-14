import { RouterProvider } from "react-router";
import { router } from "./routes";
import { TripProvider } from "./context/TripContext";
import { PackageProvider } from "./context/PackageContext";

export default function App() {
  return (
    <PackageProvider>
      <TripProvider>
        <RouterProvider router={router} />
      </TripProvider>
    </PackageProvider>
  );
}