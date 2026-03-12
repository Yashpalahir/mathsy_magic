import { auth } from "@/auth";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Navbar } from "@/components/dashboard/Navbar";
import { redirect } from "next/navigation";

export default async function TutorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session || session.user.role !== "TUTOR") {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      <Sidebar 
        role="tutor" 
        userName={session.user.name || "Tutor"} 
        userEmail={session.user.email || ""} 
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar 
          title="Tutor Dashboard" 
          userName={session.user.name || "Tutor"} 
          role="Expert Tutor" 
        />
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
