
import "dotenv/config";
import pg from "pg";
import { v2 as cloudinary } from "cloudinary";

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const products = [
  // BAGS
  {
    name: "The Form Tote",
    slug: "the-form-tote",
    description: "A structured everyday tote with a clean, understated silhouette.",
    price: 68000,
    stock: 12,
    featured: true,
    category: "bags",
    image: "https://images.pexels.com/photos/23223854/pexels-photo-23223854.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "The Everyday Carry",
    slug: "the-everyday-carry",
    description: "A refined leather-inspired bag designed for everyday use.",
    price: 72000,
    stock: 8,
    featured: true,
    category: "bags",
    image: "https://images.pexels.com/photos/23223838/pexels-photo-23223838.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "The Noir Shoulder Bag",
    slug: "the-noir-shoulder-bag",
    description: "A statement shoulder bag with a sleek, structured silhouette.",
    price: 75000,
    stock: 8,
    featured: true,
    category: "bags",
    image: "https://images.pexels.com/photos/31525075/pexels-photo-31525075.jpeg?cs=srgb&dl=pexels-dreamroom-boutique-1015377495-31525075.jpg&fm=jpg",
  },
  {
    name: "The Sculpted Carryall",
    slug: "the-sculpted-carryall",
    description: "A refined black carryall for everyday styling.",
    price: 82000,
    stock: 7,
    featured: false,
    category: "bags",
    image: "https://images.pexels.com/photos/36125059/pexels-photo-36125059.jpeg?cs=srgb&dl=pexels-kouki-walim-1227247-36125059.jpg&fm=jpg",
  },
  {
    name: "The Chain Shoulder Bag",
    slug: "the-chain-shoulder-bag",
    description: "A compact shoulder bag with a polished evening look.",
    price: 69000,
    stock: 10,
    featured: true,
    category: "bags",
    image: "https://images.pexels.com/photos/12194895/pexels-photo-12194895.jpeg?cs=srgb&dl=pexels-tarek-shahin-153182669-12194895.jpg&fm=jpg",
  },
  {
    name: "The Travel Pouch",
    slug: "the-travel-pouch",
    description: "A practical pouch for keeping everyday essentials together.",
    price: 28000,
    stock: 14,
    featured: false,
    category: "bags",
    image: "https://images.pexels.com/photos/4076565/pexels-photo-4076565.jpeg?cs=srgb&dl=pexels-prathsnap-4076565.jpg&fm=jpg",
  },

  // SHOES
  {
    name: "The Minimal Runner",
    slug: "the-minimal-runner",
    description: "A clean sneaker silhouette for relaxed everyday styling.",
    price: 85000,
    stock: 10,
    featured: true,
    category: "shoes",
    image: "https://images.pexels.com/photos/28939071/pexels-photo-28939071.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "The Court Essential",
    slug: "the-court-essential",
    description: "A versatile low-profile sneaker with a timeless look.",
    price: 78000,
    stock: 9,
    featured: false,
    category: "shoes",
    image: "https://images.pexels.com/photos/29607484/pexels-photo-29607484.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "The Cloud Sneaker",
    slug: "the-cloud-sneaker",
    description: "A fresh white sneaker with a minimal profile.",
    price: 88000,
    stock: 10,
    featured: true,
    category: "shoes",
    image: "https://images.pexels.com/photos/27204251/pexels-photo-27204251.jpeg?cs=srgb&dl=pexels-jose-martin-segura-benites-1422456152-27204251.jpg&fm=jpg",
  },
  {
    name: "The Everyday Classic",
    slug: "the-everyday-classic",
    description: "A versatile sneaker for relaxed everyday outfits.",
    price: 76000,
    stock: 12,
    featured: false,
    category: "shoes",
    image: "https://images.pexels.com/photos/34003824/pexels-photo-34003824.jpeg?cs=srgb&dl=pexels-dmitry93-34003824.jpg&fm=jpg",
  },
  {
    name: "The Studio High-Top",
    slug: "the-studio-high-top",
    description: "A classic high-top silhouette with a bold presence.",
    price: 92000,
    stock: 6,
    featured: true,
    category: "shoes",
    image: "https://images.pexels.com/photos/4271570/pexels-photo-4271570.jpeg?cs=srgb&dl=pexels-alleksana-4271570.jpg&fm=jpg",
  },
  {
    name: "The Street Form",
    slug: "the-street-form",
    description: "A contemporary high-top sneaker for statement styling.",
    price: 98000,
    stock: 7,
    featured: false,
    category: "shoes",
    image: "https://images.pexels.com/photos/5710076/pexels-photo-5710076.jpeg?cs=srgb&dl=pexels-ox-street-3848035-5710076.jpg&fm=jpg",
  },

  // ACCESSORIES
  {
    name: "The Frame",
    slug: "the-frame",
    description: "A considered accessory for a confident everyday look.",
    price: 32000,
    stock: 15,
    featured: true,
    category: "accessories",
    image: "https://images.pexels.com/photos/12352237/pexels-photo-12352237.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "The Timepiece",
    slug: "the-timepiece",
    description: "A minimal wristwatch with a classic, understated design.",
    price: 55000,
    stock: 6,
    featured: false,
    category: "accessories",
    image: "https://images.pexels.com/photos/25482574/pexels-photo-25482574.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "The Noir Watch",
    slug: "the-noir-watch",
    description: "A dark, understated timepiece with a modern feel.",
    price: 62000,
    stock: 8,
    featured: true,
    category: "accessories",
    image: "https://images.pexels.com/photos/9011184/pexels-photo-9011184.jpeg?cs=srgb&dl=pexels-chuck-9011184.jpg&fm=jpg",
  },
  {
    name: "The Classic Set",
    slug: "the-classic-set",
    description: "A considered pairing of everyday accessories.",
    price: 45000,
    stock: 10,
    featured: false,
    category: "accessories",
    image: "https://images.pexels.com/photos/6349118/pexels-photo-6349118.jpeg?cs=srgb&dl=pexels-amaan-6349118.jpg&fm=jpg",
  },
  {
    name: "The Gold Edit",
    slug: "the-gold-edit",
    description: "A warm-toned accessory edit with a timeless finish.",
    price: 58000,
    stock: 9,
    featured: true,
    category: "accessories",
    image: "https://images.pexels.com/photos/10557466/pexels-photo-10557466.jpeg?cs=srgb&dl=pexels-kaderdygnn-10557466.jpg&fm=jpg",
  },
  {
    name: "The Colour Edit",
    slug: "the-colour-edit",
    description: "A playful mix of accessories for individual styling.",
    price: 35000,
    stock: 12,
    featured: false,
    category: "accessories",
    image: "https://images.pexels.com/photos/8396300/pexels-photo-8396300.jpeg?cs=srgb&dl=pexels-ron-lach-8396300.jpg&fm=jpg",
  },
];

async function seedProducts() {
  try {
    for (const product of products) {
      console.log(`Uploading ${product.name}...`);

      const uploadedImage = await cloudinary.uploader.upload(
        product.image,
        {
          folder: "nova/products",
          public_id: product.slug,
          overwrite: true,
          resource_type: "image",
        }
      );

      const categoryResult = await pool.query(
        'SELECT "id" FROM "Category" WHERE "slug" = $1 LIMIT 1',
        [product.category]
      );

      if (categoryResult.rowCount === 0) {
        throw new Error(`Category not found: ${product.category}`);
      }

      await pool.query(
        `
        INSERT INTO "Product" (
          "name",
          "slug",
          "description",
          "price",
          "imageUrl",
          "stock",
          "featured",
          "status",
          "categoryId",
          "createdAt",
          "updatedAt"
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, 'ACTIVE', $8, NOW(), NOW())
        ON CONFLICT ("slug")
        DO UPDATE SET
          "name" = EXCLUDED."name",
          "description" = EXCLUDED."description",
          "price" = EXCLUDED."price",
          "imageUrl" = EXCLUDED."imageUrl",
          "stock" = EXCLUDED."stock",
          "featured" = EXCLUDED."featured",
          "status" = 'ACTIVE',
          "categoryId" = EXCLUDED."categoryId",
          "updatedAt" = NOW()
        `,
        [
          product.name,
          product.slug,
          product.description,
          product.price,
          uploadedImage.secure_url,
          product.stock,
          product.featured,
          categoryResult.rows[0].id,
        ]
      );

      console.log(`Saved ${product.name} successfully.`);
    }

    console.log(`NOVA catalogue completed: ${products.length} products.`);
  } catch (error) {
    console.error("Product seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seedProducts();
