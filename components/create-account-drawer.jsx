"use client"

import React, { use, useEffect } from 'react'
import {
    Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger,
} from "@/components/ui/drawer"
import { useForm } from 'react-hook-form';
import { accountSchema } from '../app/lib/schema';
// import { type } from 'os';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import {
    Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import useFetch from '../hooks/use-fetch';
import { toast } from 'sonner';
import { createAccount } from '../actions/dashboard';
import { Loader2 } from 'lucide-react';


const CreateAccountDrawer = ({ children }) => {
    const [open, setOpen] = React.useState(false);

    const { register, handleSubmit, formState: { errors }, setValue, watch, reset } = useForm({
        resolver: zodResolver(accountSchema),
        defaultValues: {
            name: "",
            type: "CURRENT",
            balance: "",
            isDefault: false,
        },
    })

    const { data: newAccount, loading: createAccountLoading, error, fn: createAccountFn } = useFetch(createAccount)

    useEffect(() => {
        if (newAccount && !createAccountLoading) {
            toast.success("Account created successfully!");
            reset();
            setOpen(false);
        }
    }, [newAccount, createAccountLoading])

    useEffect(() => {
        if (error) {
            toast.error(error.message || "Failed to create account. Please try again.");
        }
    }, [error]);

    const onSubmit = async (data) => {
        await createAccountFn(data);
    }

    return (
        <Drawer open={open} onOpenChange={setOpen} >
            <DrawerTrigger asChild>
                <div>{children}</div></DrawerTrigger>
            <DrawerContent>
                <DrawerHeader>
                    <DrawerTitle>Create New Account</DrawerTitle>
                </DrawerHeader>

                <div className='px-4 pb-4'>
                    <form className='space-y-2' onSubmit={handleSubmit(onSubmit)}>
                        <div className='space-y-2'>
                            <label htmlFor="name" className='text-sm font-medium'>Account Name</label>

                            <Input id="name" placeholder="e.g. Main Checking" {...register("name")} />
                            {errors.name && <p className='text-sm text-red-500'>{errors.name.message}</p>}
                        </div>



                        <div className='space-y-2'>
                            <label htmlFor="type" className='text-sm font-medium'>Account Type</label>

                            <Select onValueChange={(value) => setValue("type", value)} defaultValue={watch("type")}>
                                <SelectTrigger id="type" className="w-full">
                                    <SelectValue placeholder="Select Type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectItem value="CURRENT">Current</SelectItem>
                                        <SelectItem value="SAVINGS">Savings</SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                            {errors.type && <p className='text-sm text-red-500'>{errors.type.message}</p>}
                        </div>


                        <div className='space-y-2'>
                            <label htmlFor="balance" className='text-sm font-medium'>Initial Balance</label>

                            <Input id="balance" type="number" step="0.01" placeholder="e.g. 1000.00" {...register("balance")} />
                            {errors.balance && <p className='text-sm text-red-500'>{errors.balance.message}</p>}
                        </div>

                        <div className='flex items-center justify-between rounded-lg border p-3'>
                            <label htmlFor="isDefault" className='text-sm font-medium mt-1'>Set as Default </label>

                            <p>This account will be selected as your default account for transactions.</p>
                            <Switch id="isDefault"
                                onCheckedChange={(checked) => setValue("isDefault", checked)} checked={watch("isDefault")} />
                        </div>

                        <div className='flex gap-4 pt-4'>
                            <DrawerClose asChild>
                                <Button type="button" variant="outline" className="flex-1">
                                    Cancel
                                </Button>
                            </DrawerClose>

                            <Button className=" flex-1 " type="submit" disabled={createAccountLoading}>
                                {createAccountLoading ? (
                                    <> <Loader2 className="animate-spin mr-2 h-4 w-4" />
                                        Creating...
                                    </>
                                ) : (
                                    "Create Account"
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </DrawerContent >
        </Drawer >
    )
}

export default CreateAccountDrawer