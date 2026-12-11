import { Head, Link, router, usePage } from "@inertiajs/react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import DeleteProductButton from "@/components/delete-product-button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

type Product = {
    id: number;
    name: string;
    description: string | null;
    price: number;
    stock: number;
    e_url: string;
    d_url: string;
};

interface Props {
    products: Product[];
    filter: {
        search: string;
    };
    totalProducts: number;
    c_url: string;
}

export default function ProductIndex({ products, filter, totalProducts, c_url }: Props) {
    const [search, setSearch] = useState(filter.search ?? "");
    const { flash } = usePage().props as any;

    return (
        <>
            <Head title="Products" />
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
                        placeholder="Cari product..."
                        value={search}
                        onChange={(e) => {
                            const value = e.target.value;
                            setSearch(value);
                            router.get(
                                "/products",
                                { search: value },
                                { preserveState: true, replace: true }
                            );
                        }}
                    />
                    <div className="flex items-center gap-4">
                        <p className="text-sm text-muted-foreground">
                            Menampilkan {products.length} dari {totalProducts} product
                        </p>
                        <Link href={c_url}>
                            <Button>Tambah Product</Button>
                        </Link>
                    </div>
                </div>

                <div className="max-h-[70vh] overflow-y-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead>Deskripsi</TableHead>
                                <TableHead>Harga</TableHead>
                                <TableHead>Stok</TableHead>
                                <TableHead>Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center">
                                        Data tidak ditemukan
                                    </TableCell>
                                </TableRow>
                            )}
                            {products.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell>{product.id}</TableCell>
                                    <TableCell>{product.name}</TableCell>
                                    <TableCell>{product.description ?? "-"}</TableCell>
                                    <TableCell>
                                        Rp {product.price.toLocaleString("id-ID")}
                                    </TableCell>
                                    <TableCell>{product.stock}</TableCell>
                                    <TableCell>
                                        <div className="flex gap-2">
                                            <Link href={product.e_url}>
                                                <Button size="sm" variant="outline">
                                                    Edit
                                                </Button>
                                            </Link>
                                            <DeleteProductButton
                                                productId={product.id}
                                                productName={product.name}
                                            />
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

ProductIndex.layout = {
    breadcrumbs: [
        {
            title: "Products",
            href: "/products",
        },
    ],
};