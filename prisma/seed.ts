const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Step 1: Predefined list of 20 categories
  const categories = [
    "Action", "Adventure", "RPG", "Shooter", "Horror", "Sports",
    "Fighting", "Strategy", "Simulation", "Racing", "Puzzle",
    "Music", "Survival", "Open-World", "Sci-Fi", "Fantasy",
    "Platformer", "Stealth", "Party", "Arcade"
  ];

  const categoryObjects = await Promise.all(
    categories.map(async (name) => {
      return prisma.category.upsert({
        where: { name },
        update: {},
        create: { name, label: name },
      });
    })
  );

  console.log("✅ 20 Categories Seeded");

  // Step 2: Predefined list of real PC games with their categories
  const gamesWithCategories = [
    { name: "The Witcher 3: Wild Hunt", imageUrl: "witcher3.jpg", categories: ["RPG", "Open-World", "Fantasy"] },
    { name: "Cyberpunk 2077", imageUrl: "cyberpunk2077.jpg", categories: ["RPG", "Sci-Fi", "Open-World"] },
    { name: "Minecraft", imageUrl: "minecraft.jpg", categories: ["Adventure", "Survival", "Open-World"] },
    { name: "Red Dead Redemption 2", imageUrl: "rdr2.jpg", categories: ["Action", "Adventure", "Open-World"] },
    { name: "DOOM Eternal", imageUrl: "doom_eternal.jpg", categories: ["Shooter", "Action", "Sci-Fi"] },
    { name: "Half-Life: Alyx", imageUrl: "half_life_alyx.jpg", categories: ["Shooter", "Action", "Sci-Fi"] },
    { name: "The Elder Scrolls V: Skyrim", imageUrl: "skyrim.jpg", categories: ["RPG", "Fantasy", "Open-World"] },
    { name: "Call of Duty: Modern Warfare", imageUrl: "cod_mw.jpg", categories: ["Shooter", "Action"] },
    { name: "Battlefield 5", imageUrl: "battlefield5.jpg", categories: ["Shooter", "Action", "Strategy"] },
    { name: "Among Us", imageUrl: "among_us.jpg", categories: ["Party", "Strategy"] },
    { name: "Fortnite", imageUrl: "fortnite.jpg", categories: ["Shooter", "Survival", "Battle Royale"] },
    { name: "World of Warcraft", imageUrl: "wow.jpg", categories: ["RPG", "Fantasy", "Online"] },
    { name: "GTA V", imageUrl: "gta_v.jpg", categories: ["Action", "Open-World", "Adventure"] },
    { name: "Rocket League", imageUrl: "rocket_league.jpg", categories: ["Sports", "Action"] },
    { name: "Hades", imageUrl: "hades.jpg", categories: ["Action", "RPG", "Indie"] },
    { name: "Apex Legends", imageUrl: "apex_legends.jpg", categories: ["Shooter", "Battle Royale", "Action"] },
    { name: "Valorant", imageUrl: "valorant.jpg", categories: ["Shooter", "Strategy", "Action"] },
    { name: "The Sims 4", imageUrl: "sims4.jpg", categories: ["Simulation", "Strategy"] },
    { name: "Dead by Daylight", imageUrl: "dead_by_daylight.jpg", categories: ["Horror", "Survival", "Multiplayer"] },
    { name: "The Legend of Zelda: Breath of the Wild", imageUrl: "zelda_botw.jpg", categories: ["Action", "Adventure", "Fantasy"] }
  ];

  // Step 3: Insert the games and their categories
  const gamePromises = gamesWithCategories.map(async (gameData) => {
    // First, check if the game already exists by name or label
    const existingGame = await prisma.game.findUnique({
      where: { name: gameData.name }, // Check by game name
    });

    // If the game doesn't exist, create it
    if (!existingGame) {
      const game = await prisma.game.create({
        data: {
          name: gameData.name,
          label: gameData.name, // You can change this to a custom label if needed
          imageUrl: gameData.imageUrl,
        },
      });

      // Assign the appropriate categories to the game
      const categoryObjectsForGame = await Promise.all(
        gameData.categories.map(async (categoryName) => {
          const category = categoryObjects.find(cat => cat.name === categoryName);
          return prisma.gameCategory.create({
            data: { gameId: game.id, categoryId: category.id },
          });
        })
      );
    }
  });

  // Wait for all game insertions to complete
  await Promise.all(gamePromises);

  console.log("✅ 40 Real PC Games Seeded and Categorized");

  console.log("🚀 Seeding complete!");
}

main()
  .catch((error) => {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
