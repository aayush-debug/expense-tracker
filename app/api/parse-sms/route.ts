import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { smsBody } = await request.json();

        if (!smsBody) {
            return NextResponse.json({ error: 'No SMS body provided' }, { status: 400 });
        }

        // Server-side parsing logic (More secure and powerful regex or LLM integration)
        // Matches patterns like: "INR 12,000 debited from Acct... at MERCHANT on DATE"

        // 1. Extract Amount
        const amountRegex = /(?:Rs\.?|INR|₹)\s*(\d+(?:,\d+)*(?:\.\d{2})?)/i;
        const amountMatch = smsBody.match(amountRegex);
        const amount = amountMatch ? parseFloat(amountMatch[1].replace(/,/g, '')) : 0;

        // 2. Extract Merchant
        // Simplistic heuristic: Look for 'at' or 'to' followed by capitalized words
        const merchantRegex = /(?:at|to|from)\s+([A-Za-z0-9\s]+?)(?:\s+on|\.|$)/i;
        const merchantMatch = smsBody.match(merchantRegex);
        const merchant = merchantMatch ? merchantMatch[1].trim() : "Unknown";

        // 3. Determine Type
        const type = smsBody.toLowerCase().includes("credited") ? "CREDIT" : "DEBIT";

        // 4. Categorize (Simple keyword matching)
        let category = "OTHER";
        const lowerBody = smsBody.toLowerCase();
        if (lowerBody.includes("netflix") || lowerBody.includes("spotify") || lowerBody.includes("prime")) category = "SUBSCRIPTION";
        else if (lowerBody.includes("zomato") || lowerBody.includes("swiggy") || lowerBody.includes("food")) category = "FOOD";
        else if (lowerBody.includes("uber") || lowerBody.includes("ola") || lowerBody.includes("fuel")) category = "TRAVEL";

        return NextResponse.json({
            success: true,
            data: {
                amount,
                merchant,
                type,
                category,
                processedAt: new Date().toISOString()
            }
        });

    } catch (error) {
        return NextResponse.json({ error: 'Failed to process SMS' }, { status: 500 });
    }
}
