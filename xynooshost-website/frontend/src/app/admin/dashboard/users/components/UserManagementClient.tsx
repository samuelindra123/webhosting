// src/app/admin/dashboard/users/components/UserManagementClient.tsx
'use client';

import { useState } from "react";
import { Models } from "appwrite";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Loader2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { updateUserStatus } from "../actions";
import { useToast } from "@/hooks/use-toast";

type User = Models.User<Models.Preferences>;

export function UserManagementClient({ initialUsers }: { initialUsers: User[] }) {
    const [users, setUsers] = useState<User[]>(initialUsers);
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    
    // State untuk dialog konfirmasi
    const [dialogOpen, setDialogOpen] = useState(false);
    const [actionUser, setActionUser] = useState<User | null>(null);
    const { toast } = useToast();

    // Fungsi untuk men-suspend atau mengaktifkan kembali pengguna
    const handleUpdateStatus = async () => {
        if (!actionUser) return;
        setIsLoading(true);

        try {
            // Logika untuk mengubah status: jika aktif (true), jadi nonaktif (false), begitu sebaliknya
            const newStatus = !actionUser.status;
            await updateUserStatus(actionUser.$id, newStatus);
            
            // Perbarui state secara lokal untuk merefleksikan perubahan di UI
            setUsers(users.map(u => u.$id === actionUser.$id ? { ...u, status: newStatus } : u));
            
            toast({
                title: "Success",
                description: `User ${actionUser.name} has been ${newStatus ? 'activated' : 'suspended'}.`,
            });
        } catch (error) {
            toast({
                title: "Error",
                description: `Failed to update user status.`,
                variant: "destructive",
            });
            console.error(error);
        } finally {
            setIsLoading(false);
            setDialogOpen(false);
            setActionUser(null);
        }
    };
    
    // Logika untuk menyaring pengguna berdasarkan pencarian
    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>Lihat dan kelola semua pengguna platform.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-4">
                        <Input
                            placeholder="Cari berdasarkan nama atau email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="max-w-sm"
                        />
                    </div>
                    <div className="border rounded-md">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Tanggal Bergabung</TableHead>
                                    <TableHead className="text-right">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredUsers.map((user) => (
                                    <TableRow key={user.$id}>
                                        <TableCell>{user.name}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>
                                            <Badge variant={user.status ? 'default' : 'destructive'}>
                                                {user.status ? 'Active' : 'Suspended'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{new Date(user.$createdAt).toLocaleDateString()}</TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Buka menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                                    <DropdownMenuItem>Lihat Detail</DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem
                                                        className={!user.status ? "text-green-600 focus:text-green-600" : "text-destructive focus:text-destructive"}
                                                        onSelect={() => {
                                                            setActionUser(user);
                                                            setDialogOpen(true);
                                                        }}
                                                    >
                                                        {user.status ? 'Suspend User' : 'Activate User'}
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Apakah Anda yakin?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Aksi ini akan mengubah status pengguna <span className="font-bold">{actionUser?.name}</span>.
                        {actionUser?.status ? " Mereka tidak akan bisa login sampai statusnya dipulihkan." : " Mereka akan bisa login kembali."}
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Batal</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleUpdateStatus}
                        disabled={isLoading}
                        className={actionUser?.status ? "bg-destructive hover:bg-destructive/90" : "bg-green-600 hover:bg-green-700"}
                    >
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Ya, Lanjutkan
                    </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}