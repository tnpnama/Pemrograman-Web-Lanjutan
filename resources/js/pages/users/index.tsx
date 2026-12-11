import { Head, Link, router, usePage } from "@inertiajs/react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DeleteUserButton from "@/components/delete-user-button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
    e_url: string;
    d_url: string;
};

interface Props {
    users: User[];
    filter: {
        search: string;
        sort: string;
        direction: string;
    };
    totalUsers: number;
    c_url: string;
}

// Daftar kolom yang judulnya bisa diklik untuk mengurutkan
const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Nama" },
    { key: "email", label: "Email" },
    { key: "role", label: "Role" },
    { key: "created_at", label: "Dibuat" },
];

export default function UserIndex({ users, filter, totalUsers, c_url }: Props) {
    const [search, setSearch] = useState(filter.search ?? "");
    const { flash } = usePage().props as any;

    // Dipanggil saat judul kolom diklik
    const handleSort = (column: string) => {
        let direction = "asc";

        if (filter.sort === column) {
            // Kolom yang sama diklik lagi: balik arahnya
            direction = filter.direction === "asc" ? "desc" : "asc";
        } else if (column === "created_at") {
            // Kolom "Dibuat" pertama kali diklik: tampilkan yang terbaru dulu
            direction = "desc";
        }

        router.get(
            "/users",
            { search, sort: column, direction },
            { preserveState: true, replace: true }
        );
    };

    return (
        <>
            <Head title="Users Management" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {flash?.success && (
                    <div className="rounded-md bg-green-100 p-3 text-sm text-green-800">
                        {flash.success}
                    </div>
                )}
                {flash?.error && (
                    <div className="rounded-md bg-red-100 p-3 text-sm text-red-800">
                        {flash.error}
                    </div>
                )}

                <div className="flex items-center justify-between gap-4">
                    <Input
                        className="max-w-sm"
                        placeholder="Cari user..."
                        value={search}
                        onChange={(e) => {
                            const value = e.target.value;
                            setSearch(value);
                            router.get(
                                "/users",
                                {
                                    search: value,
                                    sort: filter.sort,
                                    direction: filter.direction,
                                },
                                { preserveState: true, replace: true }
                            );
                        }}
                    />
                    <div className="flex items-center gap-4">
                        <p className="text-sm text-muted-foreground">
                            Menampilkan {users.length} dari {totalUsers} user
                        </p>
                        <Link href={c_url}>
                            <Button>Tambah User</Button>
                        </Link>
                    </div>
                </div>

                {/* max-h + overflow-y-auto = tabel bisa di-scroll atas-bawah */}
                <div className="max-h-[70vh] overflow-y-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                {columns.map((col) => (
                                    <TableHead key={col.key}>
                                        <button
                                            type="button"
                                            onClick={() => handleSort(col.key)}
                                            className="cursor-pointer font-medium hover:text-foreground"
                                        >
                                            {col.label}
                                        </button>
                                    </TableHead>
                                ))}
                                <TableHead>Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center">
                                        Data tidak ditemukan
                                    </TableCell>
                                </TableRow>
                            )}
                            {users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>{user.id}</TableCell>
                                    <TableCell>{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                        <Badge>{user.role}</Badge>
                                    </TableCell>
                                    <TableCell>{user.created_at}</TableCell>
                                    <TableCell>
                                        <div className="flex gap-2">
                                            <Link href={user.e_url}>
                                                <Button size="sm" variant="outline">
                                                    Edit
                                                </Button>
                                            </Link>
                                            {user.role !== "admin" && (
                                                <DeleteUserButton userId={user.id} userName={user.name} />
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </>
    );
}

UserIndex.layout = {
    breadcrumbs: [
        {
            title: "Users Management",
            href: "/users",
        },
    ],
};