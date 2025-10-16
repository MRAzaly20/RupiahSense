import { Transaction, RiskLevel, TransactionStatus } from "@/types";

const senders = [
  "PT Bank Mandiri", "PT BCA", "PT BNI", "PT BRI", "PT CIMB Niaga",
  "PT Permata Bank", "PT Danamon", "PT OCBC NISP", "PT Maybank",
  "PT Bank Mega", "PT Panin Bank", "PT BTPN", "Gopay", "OVO", "Dana",
  "ShopeePay", "LinkAja", "Tokopedia", "Bukalapak", "Lazada"
];

const receivers = [
  "Merchant A", "Merchant B", "E-Commerce ID", "Retail Chain",
  "Food & Beverage Co", "Tech Solutions Inc", "Logistics Pro",
  "Healthcare Plus", "Education Hub", "Travel Agency",
  "Fashion Outlet", "Electronics Store", "Pharmacy Network",
  "Gas Station", "Supermarket", "Hotel Group", "Restaurant Chain",
  "Online Marketplace", "Digital Services", "Subscription Service"
];

const transactionTypes = [
  "Transfer", "Payment", "Withdrawal", "Deposit", "Refund",
  "Purchase", "Subscription", "Bill Payment", "Top Up", "Cashback"
];

function generateRiskScore(): { score: number; level: RiskLevel } {
  const rand = Math.random();
  if (rand < 0.7) {
    return { score: Math.random() * 30, level: "low" };
  } else if (rand < 0.9) {
    return { score: 30 + Math.random() * 30, level: "medium" };
  } else if (rand < 0.97) {
    return { score: 60 + Math.random() * 25, level: "high" };
  } else {
    return { score: 85 + Math.random() * 15, level: "critical" };
  }
}

function generateStatus(riskLevel: RiskLevel): TransactionStatus {
  if (riskLevel === "critical") {
    return Math.random() < 0.7 ? "flagged" : "pending";
  } else if (riskLevel === "high") {
    return Math.random() < 0.3 ? "flagged" : "completed";
  }
  const rand = Math.random();
  if (rand < 0.85) return "completed";
  if (rand < 0.95) return "pending";
  return "failed";
}

export function generateTransaction(): Transaction {
  const { score, level } = generateRiskScore();
  const status = generateStatus(level);
  
  return {
    id: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    amount: Math.random() < 0.1 
      ? Math.floor(Math.random() * 50000000) + 10000000
      : Math.floor(Math.random() * 5000000) + 100000,
    sender: senders[Math.floor(Math.random() * senders.length)],
    receiver: receivers[Math.floor(Math.random() * receivers.length)],
    timestamp: new Date(),
    status,
    riskScore: Math.round(score * 10) / 10,
    riskLevel: level,
    transactionType: transactionTypes[Math.floor(Math.random() * transactionTypes.length)],
    currency: "IDR",
  };
}

export function generateTransactions(count: number): Transaction[] {
  return Array.from({ length: count }, () => {
    const tx = generateTransaction();
    const hoursAgo = Math.floor(Math.random() * 24);
    tx.timestamp = new Date(Date.now() - hoursAgo * 60 * 60 * 1000);
    return tx;
  }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}
