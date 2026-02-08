import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { Outlet, useLoaderData } from "react-router";
import apiClient, { getCookie } from "~/utils/apiClient";
import LoadinPage from "./loadingPage";
import { SidebarInset, SidebarProvider } from "~/components/ui/sidebar";
import { AppSidebar } from "~/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "~/components/ui/breadcrumb";
import { Separator } from "~/components/ui/separator";
import { SidebarTrigger } from "~/components/ui/sidebar";

export async function clientLoader() {
  const token = getCookie("access_token");
  if (token) {
    try {
      const res = await apiClient.post("/auth/token/verify/", {
        token,
      });
      if (res.status === 200) {
        return true;
      }
    } catch (error) {
      return false;
    }
  }
  return false;
}

export function HydrateFallback() {
  return <LoadinPage />;
}

function DashboardLayout() {
  const loaderData = useLoaderData<typeof clientLoader>();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loaderData) {
      navigate("/auth/login");
    }
  }, [loaderData]);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                {location.pathname
                  .replace(/^\/|\/$/g, "")
                  .split("/")
                  .map((e, index, obj) => {
                    if (e == obj[obj.length - 1]) {
                      return (
                        <BreadcrumbItem key={e + index}>
                          <BreadcrumbPage className="capitalize">
                            {e}
                          </BreadcrumbPage>
                        </BreadcrumbItem>
                      );
                    }
                    return (
                      <>
                        <BreadcrumbItem
                          key={e + index}
                          className="hidden md:block"
                        >
                          <BreadcrumbLink asChild>
                            <Link
                              to={"/" + obj.slice(0, index + 1).join("/")}
                              className="capitalize"
                            >
                              {e}
                            </Link>
                          </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator className="hidden md:block" />
                      </>
                    );
                  })}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default DashboardLayout;
