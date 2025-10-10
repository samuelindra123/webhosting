// src/app/admin/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { account } from '@/lib/appwrite';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Users, Server, Activity, DollarSign } from 'lucide-react';
import { Loader2 } from 'lucide-react';

const DashboardPage = () => {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timestamp = new Date().toISOString();
        console.log(`\n📊📊📊 DASHBOARD PAGE COMPONENT MOUNTED 📊📊📊`);
        console.log(`[${timestamp}] 🔍 Dashboard page starting user check...`);
        
        const checkUser = async () => {
            try {
                console.log(`[${timestamp}] 📡 Getting user session from Appwrite...`);
                const currentUser = await account.get();
                
                console.log(`[${timestamp}] ✅ Dashboard page - User session verified!`);
                console.log(`[${timestamp}] 👤 User: ${currentUser.email}`);
                console.log(`[${timestamp}] 📊 Setting user state in dashboard...`);
                setUser(currentUser);
                console.log(`[${timestamp}] 🎉 Dashboard data ready!`);
                
            } catch (error: any) {
                console.log(`[${timestamp}] ❌ Dashboard page - No user session found`);
                console.log(`[${timestamp}] ❌ Error: ${error.message}`);
                console.log(`[${timestamp}] ℹ️ This is handled by the layout, not redirecting from here`);
            } finally {
                setLoading(false);
                console.log(`[${timestamp}] 🏁 Dashboard page loading complete`);
                console.log(`=====================================\n`);
            }
        };

        checkUser();
    }, []);

    console.log('DASHBOARD: Render - loading:', loading, 'user:', !!user);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-96">
                <div className="text-center">
                    <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
                    <p className="text-muted-foreground">Loading dashboard data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Success Indicator */}
            {user && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-800 font-medium">
                        ✅ Dashboard loaded successfully for {user.email}
                    </p>
                    <p className="text-green-600 text-sm mt-1">
                        Time: {new Date().toLocaleString()}
                    </p>
                </div>
            )}

            {/* Stat Cards */}
            <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Active Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">1,234</div>
                        <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Running Clusters</CardTitle>
                        <Server className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">573</div>
                        <p className="text-xs text-muted-foreground">+180.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Server Health</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">99.98%</div>
                        <p className="text-xs text-muted-foreground">
                            <Badge className="bg-green-500 hover:bg-green-600">Optimal</Badge>
                        </p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Revenue (MTD)</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$45,231.89</div>
                        <p className="text-xs text-muted-foreground">+12% from last month</p>
                    </CardContent>
                </Card>
            </div>

            {/* Tabel Data Terbaru */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Deployments</CardTitle>
                    <CardDescription>An overview of the most recent platform activities.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Activity</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Timestamp</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>Olivia Martin</TableCell>
                                <TableCell>Deployed `project-phoenix`</TableCell>
                                <TableCell><Badge>Success</Badge></TableCell>
                                <TableCell>2023-10-05 14:30</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Jackson Lee</TableCell>
                                <TableCell>Updated `auth-service`</TableCell>
                                <TableCell><Badge variant="secondary">Pending</Badge></TableCell>
                                <TableCell>2023-10-05 14:25</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Isabella Nguyen</TableCell>
                                <TableCell>Scaled `api-gateway`</TableCell>
                                <TableCell><Badge>Success</Badge></TableCell>
                                <TableCell>2023-10-05 14:20</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};

export default DashboardPage;