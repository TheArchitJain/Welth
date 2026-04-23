"use client";
import { React } from 'react'
import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardAction, CardFooter } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Link from 'next/link';
import useFetch from "@/hooks/use-fetch";
import { updateDefaultAccount } from "@/actions/accounts";
import { toast } from 'sonner';

const AccountCard = ({ account }) => {
    const { name, type, balance, isDefault, id } = account;
    const {
        loading: updateDefaultLoading,
        data: updatedAccount,
        fn: updateDefaultFn,
        error
    } = useFetch(updateDefaultAccount);

    const handleDefaultChange = async () => {
        if (isDefault) {
            toast.warning("You need at least one default account");
            return;
        }

        await updateDefaultFn(id);
    };

    useEffect(() => {
        if (updatedAccount?.success) {
            toast.success("Default account updated successfully!");
        }
    }, [updatedAccount, updateDefaultLoading]);


    return (
        <Card className=" hover:shadow-md transition-shadow group relative h-full">
            <Link href={`/account/${id}`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium capitalize">
                        {name}
                    </CardTitle>
                    <Switch
                        checked={isDefault}
                        disabled={updateDefaultLoading}
                        onClick={(e) => {
                            e.preventDefault();     // 🔥 stops navigation
                            // e.stopPropagation();    // 🔥 stops bubbling
                            handleDefaultChange();
                        }}
                    />
                </CardHeader>
                <CardContent className="flex-1">
                    <div className="text-2xl font-bold">
                        ${parseFloat(balance).toFixed(2)}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                        {type.charAt(0) + type.slice(1).toLowerCase()} Account
                    </p>
                </CardContent>
                <CardFooter className="flex justify-between text-sm text-muted-foreground mt-4">
                    <div className="flex items-center ">
                        <ArrowUpRight className="mr-0.5 h-4 w-4 text-green-500" />
                        Income
                    </div>
                    <div className="flex items-center">
                        <ArrowDownRight className="mr-0.5  h-4 w-4 text-red-500" />
                        Expense
                    </div>
                </CardFooter>
            </Link>
        </Card>
    )
}

export default AccountCard