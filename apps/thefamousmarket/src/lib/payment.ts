
import { randomUUID } from "crypto";

const TOYYIBPAY_URL = process.env.TOYYIBPAY_URL || "https://dev.toyyibpay.com";
const SECRET_KEY = process.env.TOYYIBPAY_SECRET_KEY;
const CATEGORY_CODE = process.env.TOYYIBPAY_CATEGORY_CODE;

export interface BillPayload {
    userSecretKey: string;
    categoryCode: string;
    billName: string;
    billDescription: string;
    billPriceSetting: number;
    billPayorInfo: number;
    billAmount: number; // In cents
    billReturnUrl: string;
    billCallbackUrl: string;
    billExternalReferenceNo: string;
    billTo: string;
    billEmail: string;
    billPhone: string;
    billSplitPayment: number;
    billSplitPaymentArgs: string;
    billPaymentChannel: string;
    billContentEmail: string;
    billChargeToCustomer: number;
}

export async function createBill(
    name: string,
    email: string,
    phone: string,
    amount: number, // In MYR (e.g., 50.00)
    title: string,
    description: string
) {
    if (!SECRET_KEY || !CATEGORY_CODE) {
        throw new Error("Missing ToyyibPay configuration");
    }

    const refNo = randomUUID();
    const amountInCents = amount * 100;

    const payload: BillPayload = {
        userSecretKey: SECRET_KEY,
        categoryCode: CATEGORY_CODE,
        billName: title,
        billDescription: description,
        billPriceSetting: 1,
        billPayorInfo: 1,
        billAmount: amountInCents,
        billReturnUrl: `${process.env.NEXTAUTH_URL}/payment/status`,
        billCallbackUrl: `${process.env.NEXTAUTH_URL}/api/payment/callback`,
        billExternalReferenceNo: refNo,
        billTo: name,
        billEmail: email,
        billPhone: phone,
        billSplitPayment: 0,
        billSplitPaymentArgs: "",
        billPaymentChannel: "FPX,CREDITCARD",
        billContentEmail: "Thank you for purchasing!",
        billChargeToCustomer: 1,
    };

    try {
        const res = await fetch(`${TOYYIBPAY_URL}/index.php/api/createBill`, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams(payload as any),
        });

        const data = await res.json();

        if (Array.isArray(data) && data[0]?.BillCode) {
            return {
                success: true,
                billCode: data[0].BillCode,
                refNo,
                paymentUrl: `${TOYYIBPAY_URL}/${data[0].BillCode}`
            };
        } else {
            console.error("ToyyibPay Error:", data);
            return { success: false, error: "Failed to create bill" };
        }

    } catch (error) {
        console.error("Payment creation failed:", error);
        return { success: false, error: "Payment network error" };
    }
}
