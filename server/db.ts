import { and, desc, eq, gte, lte, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertOrder, InsertServer, Order, orders, Server, servers, InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ===== Servers =====

export async function getAllServers(): Promise<Server[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(servers).where(eq(servers.isActive, 1));
}

export async function getServerById(id: number): Promise<Server | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(servers).where(eq(servers.id, id)).limit(1);
  return result[0];
}

export async function createServer(server: InsertServer): Promise<Server> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(servers).values(server);
  return getServerById(Number(result[0].insertId)) as Promise<Server>;
}

// ===== Orders =====

export async function createOrder(order: InsertOrder): Promise<Order> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(orders).values(order);
  return getOrderById(Number(result[0].insertId)) as Promise<Order>;
}

export async function getOrderById(id: number): Promise<Order | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  return result[0];
}

export async function getOrdersByUserId(userId: number): Promise<Order[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt));
}

interface OrderFilters {
  serverId?: number;
  type?: "items" | "adena" | "account";
  minPrice?: number;
  maxPrice?: number;
  status?: "active" | "sold" | "cancelled";
}

export async function getOrders(filters: OrderFilters = {}): Promise<Order[]> {
  const db = await getDb();
  if (!db) return [];

  const conditions = [];
  
  if (filters.serverId) {
    conditions.push(eq(orders.serverId, filters.serverId));
  }
  
  if (filters.type) {
    conditions.push(eq(orders.type, filters.type));
  }
  
  if (filters.minPrice !== undefined) {
    conditions.push(gte(orders.price, filters.minPrice));
  }
  
  if (filters.maxPrice !== undefined) {
    conditions.push(lte(orders.price, filters.maxPrice));
  }
  
  if (filters.status) {
    conditions.push(eq(orders.status, filters.status));
  } else {
    // Por padrão, mostrar apenas ordens ativas
    conditions.push(eq(orders.status, "active"));
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
  
  return db
    .select()
    .from(orders)
    .where(whereClause)
    .orderBy(desc(orders.createdAt));
}

export async function updateOrderStatus(
  orderId: number,
  status: "active" | "sold" | "cancelled"
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(orders).set({ status }).where(eq(orders.id, orderId));
}

// ===== Tax Calculation =====

export function calculateFee(price: number): number {
  // Preço em centavos
  const priceInDollars = price / 100;
  
  if (priceInDollars > 100) {
    // 10% para transações acima de $100
    return Math.floor(price * 0.1);
  } else {
    // Taxa fixa de $10 para transações abaixo de $100
    return 1000; // $10 em centavos
  }
}
