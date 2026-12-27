import prisma from "@/utils/connect";
import { NextResponse } from "next/server";

export const categoriesData = [
  {
    slug: "pizzas",
    title: "Cheesy Pizzas",
    desc: "Pizza Paradise: Irresistible slices, mouthwatering toppings, and cheesy perfection.",
    img: "/temporary/m3.png",
    color: "white",
  },
  {
    slug: "burgers",
    title: "Juicy Burgers",
    desc: "Burger Bliss: Juicy flame-grilled patties, bold flavors, and gourmet toppings.",
    img: "/temporary/m2.png",
    color: "black",
  },
  {
    slug: "pastas",
    title: "Italian Pastas",
    desc: "Savor authentic Italian handmade pasta cooked al dente in rich savory sauces.",
    img: "/temporary/m1.png",
    color: "white",
  },
  {
    slug: "drinks",
    title: "Refreshing Drinks",
    desc: "Cool down with our handcrafted cocktails, iced teas, and authentic Italian sodas.",
    img: "/temporary/m2.png",
    color: "black",
  },
  {
    slug: "desserts",
    title: "Sweet Desserts",
    desc: "End your meal on a sweet note with artisanal gelato, tiramisu, and cakes.",
    img: "/temporary/m3.png",
    color: "white",
  },
];

export const productsData = [
  // --- PIZZAS (10 Items) ---
  {
    title: "Sicilian",
    desc: "Fiery combination of spicy pepperoni, jalapeños, crushed red pepper flakes, and melted mozzarella cheese.",
    img: "/temporary/p1.png",
    price: 24.9,
    isFeatured: true,
    catSlug: "pizzas",
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    title: "Bella Napoli",
    desc: "Thin crispy crust, tangy tomato sauce, buffalo mozzarella, fresh basil, and extra virgin olive oil.",
    img: "/temporary/p3.png",
    price: 26.9,
    isFeatured: true,
    catSlug: "pizzas",
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    title: "Margherita Magic",
    desc: "A timeless classic showcasing fresh sweet tomatoes, creamy mozzarella, fragrant basil, and balsamic drizzle.",
    img: "/temporary/p6.png",
    price: 22.9,
    isFeatured: true,
    catSlug: "pizzas",
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    title: "Mediterranean Delight",
    desc: "Zesty Greek feta cheese, Kalamata olives, sun-dried tomatoes, roasted garlic, and wild oregano.",
    img: "/temporary/p8.png",
    price: 31.9,
    isFeatured: true,
    catSlug: "pizzas",
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    title: "Pesto Primavera",
    desc: "Basil pesto base topped with artichoke hearts, zucchini ribbons, mozzarella, and toasted pine nuts.",
    img: "/temporary/p10.png",
    price: 27.9,
    isFeatured: false,
    catSlug: "pizzas",
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    title: "Veggie Supreme",
    desc: "Loaded with bell peppers, red onions, portobello mushrooms, black olives, and sweet sweetcorn.",
    img: "/temporary/p11.png",
    price: 23.9,
    isFeatured: false,
    catSlug: "pizzas",
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    title: "Four Cheese Fantasy",
    desc: "Melty blend of rich mozzarella, aged cheddar, sharp provolone, and authentic Italian parmesan.",
    img: "/temporary/p12.png",
    price: 28.9,
    isFeatured: false,
    catSlug: "pizzas",
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    title: "Spicy Pepperoni Feast",
    desc: "Double layer of spicy beef pepperoni over seasoned crushed tomato marinara and gooey mozzarella.",
    img: "/temporary/p1.png",
    price: 25.9,
    isFeatured: false,
    catSlug: "pizzas",
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    title: "BBQ Chicken Ranch",
    desc: "Grilled marinated chicken breast, smoky Texas barbecue sauce, caramelized sweet onions, and ranch swirl.",
    img: "/temporary/p3.png",
    price: 29.9,
    isFeatured: false,
    catSlug: "pizzas",
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    title: "Truffle Mushroom Crunch",
    desc: "Earthy sautéed wild mushrooms, white truffle oil, fontina cheese, fresh thyme, and crispy leeks.",
    img: "/temporary/p6.png",
    price: 33.9,
    isFeatured: false,
    catSlug: "pizzas",
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },

  // --- BURGERS (8 Items) ---
  {
    title: "Bacon Deluxe",
    desc: "Smoky goodness with flame-grilled beef patty, crispy bacon, melted cheddar, and tangy BBQ glaze.",
    img: "/temporary/p2.png",
    price: 18.9,
    isFeatured: true,
    catSlug: "burgers",
    options: [
      { title: "Single", additionalPrice: 0 },
      { title: "Double", additionalPrice: 5 },
    ],
  },
  {
    title: "Jalapeño Fiesta",
    desc: "Juicy beef patty, fiery pickled jalapeños, pepper jack cheese, and zesty chipotle mayo on toasted brioche.",
    img: "/temporary/p5.png",
    price: 19.9,
    isFeatured: true,
    catSlug: "burgers",
    options: [
      { title: "Single", additionalPrice: 0 },
      { title: "Double", additionalPrice: 5 },
    ],
  },
  {
    title: "Hawaiian Teriyaki",
    desc: "Flame-grilled patty with grilled sweet pineapple ring, sweet teriyaki glaze, and crisp lettuce.",
    img: "/temporary/p9.png",
    price: 21.9,
    isFeatured: true,
    catSlug: "burgers",
    options: [
      { title: "Single", additionalPrice: 0 },
      { title: "Double", additionalPrice: 5 },
    ],
  },
  {
    title: "Classic Cheeseburger",
    desc: "Prime Angus beef patty, American cheddar cheese, dill pickles, onions, ketchup, and house secret sauce.",
    img: "/temporary/p2.png",
    price: 14.9,
    isFeatured: false,
    catSlug: "burgers",
    options: [
      { title: "Single", additionalPrice: 0 },
      { title: "Double", additionalPrice: 5 },
    ],
  },
  {
    title: "Double Smoked BBQ Burger",
    desc: "Two juicy patties stacked with double bacon, crispy onion rings, sharp cheddar, and bourbon barbecue sauce.",
    img: "/temporary/p5.png",
    price: 22.9,
    isFeatured: false,
    catSlug: "burgers",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Monster", additionalPrice: 6 },
    ],
  },
  {
    title: "Crispy Chicken Supreme",
    desc: "Golden buttermilk fried chicken breast, honey mustard slaw, garlic mayo, and butter pickles.",
    img: "/temporary/p9.png",
    price: 16.9,
    isFeatured: false,
    catSlug: "burgers",
    options: [
      { title: "Mild", additionalPrice: 0 },
      { title: "Extra Spicy", additionalPrice: 1 },
    ],
  },
  {
    title: "Truffle Swiss Angus",
    desc: "Angus beef, melted imported Swiss cheese, truffle aioli, sautéed garlic mushrooms on a glossy pretzel bun.",
    img: "/temporary/p2.png",
    price: 24.9,
    isFeatured: false,
    catSlug: "burgers",
    options: [
      { title: "Single", additionalPrice: 0 },
      { title: "Double", additionalPrice: 5 },
    ],
  },
  {
    title: "Spicy Veggie Crunch",
    desc: "Crispy plant-based patty with fresh avocado slices, roasted peppers, spinach, and sweet vegan herb mayo.",
    img: "/temporary/p5.png",
    price: 13.9,
    isFeatured: false,
    catSlug: "burgers",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Extra Avocado", additionalPrice: 3 },
    ],
  },

  // --- PASTAS (8 Items) ---
  {
    title: "Spicy Arrabbiata",
    desc: "Penne pasta in a fiery San Marzano tomato sauce infused with garlic, red chili flakes, and fresh basil.",
    img: "/temporary/p4.png",
    price: 19.9,
    isFeatured: true,
    catSlug: "pastas",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Add Grilled Chicken", additionalPrice: 4 },
      { title: "Add Shrimp", additionalPrice: 6 },
    ],
  },
  {
    title: "Garlic Parmesan Linguine",
    desc: "Linguine smothered in rich velvety Parmesan cream, crushed roasted garlic, and chopped flat parsley.",
    img: "/temporary/p7.png",
    price: 22.9,
    isFeatured: true,
    catSlug: "pastas",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Add Grilled Chicken", additionalPrice: 4 },
      { title: "Add Shrimp", additionalPrice: 6 },
    ],
  },
  {
    title: "Creamy Fettuccine Alfredo",
    desc: "Silky fettuccine ribbons tossed in slow-simmered heavy cream, butter, and 24-month aged parmesan.",
    img: "/temporary/p4.png",
    price: 21.9,
    isFeatured: false,
    catSlug: "pastas",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Add Grilled Chicken", additionalPrice: 4 },
      { title: "Add Shrimp", additionalPrice: 6 },
    ],
  },
  {
    title: "Truffle Carbonara",
    desc: "Spaghetti with crispy guanciale, free-range egg yolks, pecorino romano, and black truffle shaving.",
    img: "/temporary/p7.png",
    price: 24.9,
    isFeatured: false,
    catSlug: "pastas",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Extra Truffle", additionalPrice: 5 },
    ],
  },
  {
    title: "Baked Four Cheese Penne",
    desc: "Penne baked in bubbling marinara sauce with ricotta, mozzarella, fontina, and crunchy herbed breadcrumbs.",
    img: "/temporary/p4.png",
    price: 20.9,
    isFeatured: false,
    catSlug: "pastas",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Add Meatballs", additionalPrice: 4 },
    ],
  },
  {
    title: "Seafood Marinara Tagliatelle",
    desc: "Tender calamari, king tiger prawns, and black mussels simmered in white wine garlic tomato sauce.",
    img: "/temporary/p7.png",
    price: 26.9,
    isFeatured: false,
    catSlug: "pastas",
    options: [
      { title: "Mild", additionalPrice: 0 },
      { title: "Spicy", additionalPrice: 0 },
    ],
  },
  {
    title: "Pesto Genovese Fusilli",
    desc: "Fusilli spirals coated in fragrant Genovese basil pesto, roasted cherry tomatoes, and shaved parmesan.",
    img: "/temporary/p4.png",
    price: 18.9,
    isFeatured: false,
    catSlug: "pastas",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Add Chicken", additionalPrice: 4 },
    ],
  },
  {
    title: "Lasagna Bolognese Rustica",
    desc: "Layers of fresh pasta sheets, slow-simmered beef bolognese ragù, creamy béchamel, and melted mozzarella.",
    img: "/temporary/p7.png",
    price: 23.9,
    isFeatured: false,
    catSlug: "pastas",
    options: [
      { title: "Classic Single Portion", additionalPrice: 0 },
      { title: "Large Portion", additionalPrice: 5 },
    ],
  },

  // --- DRINKS (6 Items) ---
  {
    title: "Classic Italian Lemonade",
    desc: "Freshly squeezed Sicilian lemons, cane sugar syrup, sparkling soda, and fragrant mint sprigs.",
    img: "/temporary/p1.png",
    price: 4.9,
    isFeatured: false,
    catSlug: "drinks",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Large", additionalPrice: 1.5 },
    ],
  },
  {
    title: "Sparkling Berry Mojito",
    desc: "Crushed mixed forest berries, fresh lime juice, wild mint leaves, and effervescent sparkling soda.",
    img: "/temporary/p2.png",
    price: 6.9,
    isFeatured: false,
    catSlug: "drinks",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Large", additionalPrice: 1.5 },
    ],
  },
  {
    title: "Iced Caramel Macchiato",
    desc: "Rich espresso roast poured over chilled whole milk, vanilla essence, and rich buttery caramel drizzle.",
    img: "/temporary/p3.png",
    price: 5.9,
    isFeatured: false,
    catSlug: "drinks",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Large", additionalPrice: 1.5 },
    ],
  },
  {
    title: "Peach Mango Iced Tea",
    desc: "Slow-brewed black Ceylon tea infused with juicy Georgia peach nectar and tropical mango purée.",
    img: "/temporary/p4.png",
    price: 5.5,
    isFeatured: false,
    catSlug: "drinks",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Large", additionalPrice: 1.5 },
    ],
  },
  {
    title: "San Pellegrino Aranciata",
    desc: "Crisp and sparkling Italian orange soda made with real sun-ripened Mediterranean oranges.",
    img: "/temporary/p5.png",
    price: 4.5,
    isFeatured: false,
    catSlug: "drinks",
    options: [
      { title: "Can 330ml", additionalPrice: 0 },
    ],
  },
  {
    title: "Fresh Mint Green Cooler",
    desc: "Refreshing cucumber ribbons, muddled spearmint, green apple juice, and chilled tonic water.",
    img: "/temporary/p6.png",
    price: 5.9,
    isFeatured: false,
    catSlug: "drinks",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Large", additionalPrice: 1.5 },
    ],
  },

  // --- DESSERTS (6 Items) ---
  {
    title: "Classic Tiramisu",
    desc: "Espresso-dipped savoiardi ladyfingers layered with fluffy mascarpone cream and dusted with dark cocoa.",
    img: "/temporary/p7.png",
    price: 8.9,
    isFeatured: false,
    catSlug: "desserts",
    options: [
      { title: "Single Slice", additionalPrice: 0 },
      { title: "Shareable (2 Slices)", additionalPrice: 6 },
    ],
  },
  {
    title: "Warm Molten Lava Cake",
    desc: "Decadent dark Belgian chocolate cake with a warm flowing chocolate center, served with vanilla gelato.",
    img: "/temporary/p8.png",
    price: 9.9,
    isFeatured: false,
    catSlug: "desserts",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Extra Scoop Gelato", additionalPrice: 2.5 },
    ],
  },
  {
    title: "Sicilian Cannoli Trio",
    desc: "Three golden crispy pastry shells filled with sweetened ricotta cheese, mini chocolate chips, and pistachios.",
    img: "/temporary/p9.png",
    price: 7.9,
    isFeatured: false,
    catSlug: "desserts",
    options: [
      { title: "3 Pieces", additionalPrice: 0 },
      { title: "6 Pieces", additionalPrice: 6 },
    ],
  },
  {
    title: "New York Cheesecake",
    desc: "Velvety smooth baked cream cheese over a buttery graham cracker crust, topped with fresh strawberry coulis.",
    img: "/temporary/p10.png",
    price: 8.5,
    isFeatured: false,
    catSlug: "desserts",
    options: [
      { title: "Single Slice", additionalPrice: 0 },
    ],
  },
  {
    title: "Raspberry Panna Cotta",
    desc: "Silky chilled vanilla bean cream pudding crowned with tart wild raspberry glaze and fresh mint.",
    img: "/temporary/p11.png",
    price: 7.5,
    isFeatured: false,
    catSlug: "desserts",
    options: [
      { title: "Single Cup", additionalPrice: 0 },
    ],
  },
  {
    title: "Artisanal Gelato Bowl",
    desc: "Three generous scoops of authentic Italian gelato (choice of Pistachio, Dark Chocolate, and Stracciatella).",
    img: "/temporary/p12.png",
    price: 6.9,
    isFeatured: false,
    catSlug: "desserts",
    options: [
      { title: "3 Scoops", additionalPrice: 0 },
      { title: "Waffle Bowl + Toppings", additionalPrice: 2 },
    ],
  },
];

export const GET = async () => {
  try {
    // 1. Seed Categories first (upsert so it doesn't fail if already present)
    for (const cat of categoriesData) {
      await prisma.category.upsert({
        where: { slug: cat.slug },
        update: cat,
        create: cat,
      });
    }

    // 2. Check how many products already exist
    const currentProductsCount = await prisma.product.count();

    // 3. Insert all products
    let insertedCount = 0;
    for (const prod of productsData) {
      const existing = await prisma.product.findFirst({
        where: { title: prod.title },
      });

      if (!existing) {
        await prisma.product.create({
          data: prod,
        });
        insertedCount++;
      }
    }

    const totalProducts = await prisma.product.count();
    const totalCategories = await prisma.category.count();

    return NextResponse.json({
      success: true,
      message: `Database successfully seeded! Added ${insertedCount} new products.`,
      stats: {
        totalCategories,
        totalProducts,
      },
    });
  } catch (error: any) {
    console.error("Seed error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to seed database",
        hint: "Make sure your PostgreSQL database is running before seeding.",
      },
      { status: 500 }
    );
  }
};

