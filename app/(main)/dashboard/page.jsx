import React from 'react'
import { CreateAccountDrawer } from '@/components/create-account-drawer'
import { Plus } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { getDashboardData, getUserAccounts } from '../../../actions/dashboard'
import AccountCard from './_components/account-card'
import { de } from 'zod/v4/locales'
import { getCurrentBudget } from '@/actions/budget';
import { BudgetProgress } from './_components/budget-progress'
import { DashboardOverview } from '../transaction/_components/transaction-overview'

async function DashboardPage() {
    const account = await getUserAccounts();

    const defaultAccount = account.find((account) => account.isDefault);
    let budgetData = null;
    if (defaultAccount) {
        budgetData = await getCurrentBudget(defaultAccount.id);
    }
    const transactions = await getDashboardData();
    // console.log(budgetData);
    return (
        <div className='space-y-8'>
            {/* Budget Progress */}
            {defaultAccount && <BudgetProgress
                initialBudget={budgetData?.budget}
                currentExpenses={budgetData?.currentExpenses || 0} />}


            {/* Overview */}
            <DashboardOverview
                accounts={account}
                transactions={transactions || []}
            />



            {/* Account Grid */}
            <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3 '>
                <CreateAccountDrawer>
                    <Card className="hover:shadow-lg cursor-pointer border-dashed transition-shadow h-full ">
                        <CardContent className="flex flex-col items-center justify-center text-muted-foreground h-full pt-5">
                            <Plus className='h-10 w-10 mb-2' />
                            <p className='text-sm font-medium'>Add New Account</p>
                        </CardContent>
                    </Card>
                </CreateAccountDrawer>

                {account.length > 0 && account.map((account) => {
                    return <AccountCard key={account.id} account={account} />;
                })}
            </div>

        </div>
    )
}

export default DashboardPage