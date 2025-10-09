// src/app/admin/dashboard/users/page.tsx

import { listUsers } from "./actions";
import { UserManagementClient } from "@/app/admin/dashboard/users/components/UserManagementClient";
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from "@/components/ui/breadcrumb";

// Fungsi ini berjalan di server untuk mengambil semua pengguna dengan aman
async function getUsers() {
    try {
        const users = await listUsers();
        return users;
    } catch (error) {
        console.error("Gagal mengambil daftar pengguna:", error);
        return [];
    }
}

const UserManagementPage = async () => {
    const users = await getUsers();

    return (
        <div className="space-y-4">
             <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/admin/dashboard">Dashboard</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage>User Management</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            {/* Mengirim data pengguna awal ke komponen klien */}
            <UserManagementClient initialUsers={users} />
        </div>
    );
};

export default UserManagementPage;