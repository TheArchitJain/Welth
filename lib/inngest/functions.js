// src/inngest/functions.ts
import { inngest } from "./client";
import { db } from "@/lib/prisma";
import EmailTemplate from "@/emails/template";

import { sendEmail } from "@/actions/send-email";


export const checkBudgetAlerts = inngest.createFunction(
  {
    id: "check-budget-alert",
    name: "Check Budget Alert",
    triggers: {
      cron: "0 */6 * * *", // ✅ moved here
    },
  },
  async ({ step }) => {
    const budgets = await step.run("fetch-budgets", async () => {
      return await db.budget.findMany({
        include: {
          user: {
            include: {
              accounts: {
                where: {
                  isDefault: true,
                },
              },
            },
          },
        },
      })
    });
    for (const budget of budgets) {
      const defaultAccount = budget.user.accounts[0];
      if (!defaultAccount) continue; // Skip if no default account

      await step.run(`check-budget-${budget.id}`, async () => {
        const startDate = new Date();
        startDate.setDate(1); // Start of current month

        // Calculate total expenses for the default account only
        const expenses = await db.transaction.aggregate({
          where: {
            userId: budget.userId,
            accountId: defaultAccount.id, // Only consider default account
            type: "EXPENSE",
            date: {
              gte: startDate,
            },
          },
          _sum: {
            amount: true,
          },
        });

        const totalExpenses = expenses._sum.amount?.toNumber() || 0;
        const budgetAmount = budget.amount;
        const percentageUsed = (totalExpenses / budgetAmount) * 100;
        console.log("percentageUsed:", percentageUsed);
        // Check if we should send an alert
        if (
          percentageUsed >= 0 && // Default threshold of 80%
          (!budget.lastAlertSent ||
            isNewMonth(new Date(budget.lastAlertSent), new Date()))

        ) {
          await sendEmail({
            to: budget.user.email,
            subject: `Budget Alert for ${defaultAccount.name}`,
            react: EmailTemplate({
              userName: budget.user.name,
              type: "budget-alert",
              data: {
                percentageUsed,
                budgetAmount: Number(budgetAmount),
                totalExpenses: Number(totalExpenses),
                accountName: defaultAccount.name,
              },
            }),
          });
          // console.log("ENTERED EMAIL BLOCK ✅");
          // const res = await sendEmail({
          //   to: "architjain.kjain@gmail.com",
          //   subject: "TEST EMAIL",
          //   react: EmailTemplate({
          //     userName: "Test",
          //     type: "budget-alert",
          //     data: {
          //       percentageUsed: 90,
          //       budgetAmount: 5000,
          //       totalExpenses: 4500,
          //     },
          //   }),
          // });
          // console.log("EMAIL RESPONSE:", res);

          // Update last alert sent
          await db.budget.update({
            where: { id: budget.id },
            data: { lastAlertSent: new Date() },
          });
        }
      });
    }
  });
function isNewMonth(lastAlertDate, currentDate) {
  return (
    lastAlertDate.getMonth() !== currentDate.getMonth() ||
    lastAlertDate.getFullYear() !== currentDate.getFullYear()
  );
}