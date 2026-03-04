import { Outlet } from "react-router-dom"
import { SidebarProvider, SidebarTrigger, SidebarRail } from "../ui/sidebar"
import { Toaster } from "sonner"
import { AppSidebarAdmin } from "../ui/app-sidebar-admin"
function AdminLayout() {
  return (
    <SidebarProvider>
      <AppSidebarAdmin />
      <SidebarRail />
      <main className="w-full">
        <SidebarTrigger />
        <Toaster position="top-center" />
        <div>
          <div className="flex justify-center p-2 text-2xl font-bold mb-1">HR Management System</div>
          <hr className="mb-1" />
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  )
}
export default AdminLayout
