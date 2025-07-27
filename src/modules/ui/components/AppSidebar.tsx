import { Bot, ChartLine, Wallet, FileChartColumn } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// Menu items.
const items = [
  {
    title: "Sales Analytics",
    url: "#",
    icon: FileChartColumn,
  },
  {
    title: "Business Forecast",
    url: "#",
    icon: ChartLine,
  },
  {
    title: "Income and Expenses",
    url: "#",
    icon: Wallet,
  },
  {
    title: "Financial Chatbot and Tools",
    url: "#",
    icon: Bot,
  },
];

const AppSidebar = () => {
  return (
    <Sidebar>
      <SidebarContent className="bg-[#0A192C] text-white">
        <SidebarGroup>
          <SidebarGroupLabel className="text-white text-xl">
            Chrematos
          </SidebarGroupLabel>
          <SidebarGroupContent className="pt-4">
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default AppSidebar;
