import AppRoutes from "./routes/AppRoutes";
export default function App() {
  return (
    <>
      <div
        role="status"
        className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs font-medium text-amber-950 sm:text-sm"
      >
        DEMO MODE · Sample data and changes stay in this browser. Do not enter
        real personal information.
      </div>
      <AppRoutes />
    </>
  );
}
