import { drizzle } from "drizzle-orm/mysql2";
import { servers } from "./drizzle/schema.js";

const db = drizzle(process.env.DATABASE_URL);

const lineage2Servers = [
  // Servidores Oficiais
  { name: "Aden", region: "NA" },
  { name: "Chronos", region: "NA" },
  { name: "Naia", region: "NA" },
  { name: "Talking Island", region: "NA" },
  
  // Servidores Europeus
  { name: "Core", region: "EU" },
  { name: "Ramona", region: "EU" },
  { name: "Shilen", region: "EU" },
  
  // Servidores da Ásia
  { name: "Skelth", region: "AS" },
  { name: "Gludio", region: "AS" },
  
  // Servidores Privados Populares
  { name: "L2 Classic", region: "Private" },
  { name: "L2 Essence", region: "Private" },
  { name: "L2 Reborn", region: "Private" },
  { name: "L2 Phoenix", region: "Private" },
  { name: "L2 Dragon", region: "Private" },
];

async function seed() {
  console.log("🌱 Seeding servers...");
  
  for (const server of lineage2Servers) {
    try {
      await db.insert(servers).values(server).onDuplicateKeyUpdate({
        set: { region: server.region },
      });
      console.log(`✓ Added server: ${server.name} (${server.region})`);
    } catch (error) {
      console.error(`✗ Failed to add server ${server.name}:`, error.message);
    }
  }
  
  console.log("✅ Seeding completed!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seeding failed:", error);
  process.exit(1);
});
