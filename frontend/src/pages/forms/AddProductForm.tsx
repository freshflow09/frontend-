"use client";
import React, { useState } from "react";
import { Label } from "../../components/ui/label";
import { Input } from "../../components/ui/Input";
import { cn } from "../../lib/utils";

export default function AddProductForm() {
    const [data, setData] = useState({
        productName: "",
        category: "",
        brand: "",
        unitType: "",
        supplierName: "",
        quantity: "",
        costPrice: "",
        sellingPrice: "",
        arrivalDate: "",
        expiryDate: "",
        storageType: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Form submitted", data);
        // Add logic to submit data to your backend here
    };

    return (
        <div className="shadow-input mx-auto w-full max-w-2xl rounded-none bg-white p-4 md:rounded-2xl md:p-8 dark:bg-black">
            <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
                Add New Product
            </h2>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                Fill out all product details below.
            </p>

            <form className="my-8" onSubmit={handleSubmit}>
                <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
                    <LabelInputContainer>
                        <Label htmlFor="productName">Product Name</Label>
                        <Input id="productName" placeholder="Apples" type="text" value={data.productName} onChange={handleChange} required />
                    </LabelInputContainer>
                    <LabelInputContainer>
                        <Label htmlFor="category">Category</Label>
                        <Input id="category" placeholder="Fruits" type="text" value={data.category} onChange={handleChange} required />
                    </LabelInputContainer>
                </div>

                <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
                    <LabelInputContainer>
                        <Label htmlFor="brand">Brand</Label>
                        <Input id="brand" placeholder="FreshFarm" type="text" value={data.brand} onChange={handleChange} />
                    </LabelInputContainer>
                    <LabelInputContainer>
                        <Label htmlFor="unitType">Unit Type</Label>
                        <Input id="unitType" placeholder="kg, box, lit" type="text" value={data.unitType} onChange={handleChange} required />
                    </LabelInputContainer>
                </div>

                <LabelInputContainer className="mb-4">
                    <Label htmlFor="supplierName">Supplier Name</Label>
                    <Input id="supplierName" placeholder="Local Orchards Inc." type="text" value={data.supplierName} onChange={handleChange} />
                </LabelInputContainer>

                <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
                    <LabelInputContainer>
                        <Label htmlFor="quantity">Quantity</Label>
                        <Input id="quantity" placeholder="100" type="number" value={data.quantity} onChange={handleChange} required />
                    </LabelInputContainer>
                    <LabelInputContainer>
                        <Label htmlFor="costPrice">Cost Price</Label>
                        <Input id="costPrice" placeholder="50.00" type="number" step="0.01" value={data.costPrice} onChange={handleChange} required />
                    </LabelInputContainer>
                    <LabelInputContainer>
                        <Label htmlFor="sellingPrice">Selling Price</Label>
                        <Input id="sellingPrice" placeholder="75.00" type="number" step="0.01" value={data.sellingPrice} onChange={handleChange} required />
                    </LabelInputContainer>
                </div>

                <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
                    <LabelInputContainer>
                        <Label htmlFor="arrivalDate">Arrival Date</Label>
                        <Input id="arrivalDate" type="date" value={data.arrivalDate} onChange={handleChange} required />
                    </LabelInputContainer>
                    <LabelInputContainer>
                        <Label htmlFor="expiryDate">Expiry Date</Label>
                        <Input id="expiryDate" type="date" value={data.expiryDate} onChange={handleChange} required />
                    </LabelInputContainer>
                </div>

                <LabelInputContainer className="mb-8">
                    <Label htmlFor="storageType">Storage Type</Label>
                    <Input id="storageType" placeholder="Cold Storage, Room Temp" type="text" value={data.storageType} onChange={handleChange} />
                </LabelInputContainer>

                <button
                    className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
                    type="submit"
                >
                    Add Product &rarr;
                    <BottomGradient />
                </button>
            </form>
        </div>
    );
}

const BottomGradient = () => {
    return (
        <>
            <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
            <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
        </>
    );
};

const LabelInputContainer = ({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) => {
    return (
        <div className={cn("flex w-full flex-col space-y-2", className)}>
            {children}
        </div>
    );
};
