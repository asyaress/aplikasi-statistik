"use client";

import { TabBar } from "@/components/TabBar";
import { Screen } from "@/components/Screen";
import { usePathname } from "next/navigation";

export default function TabsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <Screen>
      <div className="pb-24">
        {children}
      </div>
      <TabBar pathname={pathname ?? ""} />
    </Screen>
  );
}
