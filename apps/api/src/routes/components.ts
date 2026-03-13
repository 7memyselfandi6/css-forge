import { Hono } from "hono";
import { db, components } from "@repo/db";
import { CreateComponentSchema, UpdateComponentSchema } from "@repo/shared";
import { zValidator } from "@hono/zod-validator";
import { eq, desc, and, or, ilike } from "drizzle-orm";

const router = new Hono();

// GET /components - Discovery with search and sorting
router.get("/", async (c) => {
  const { search, sort, authorId } = c.req.query();
  
  try {
    const where = [];
    if (search) {
      where.push(
        or(
          ilike(components.title, `%${search}%`),
          ilike(components.description, `%${search}%`),
          ilike(components.baseClass, `%${search}%`)
        )
      );
    }
    if (authorId) {
      where.push(eq(components.authorId, authorId));
    }

    const orderBy = [];
    if (sort === "newest") {
      orderBy.push(desc(components.createdAt));
    } else if (sort === "featured") {
      orderBy.push(desc(components.isFeatured));
    } else {
      orderBy.push(desc(components.createdAt));
    }

    const data = await db.query.components.findMany({
      where: where.length > 0 ? and(...where) : undefined,
      orderBy,
      with: {
        author: {
          columns: {
            password: false,
          }
        },
      },
    });

    return c.json(data);
  } catch (error) {
    console.error(error);
    return c.json({ error: "Internal Server Error" }, 500);
  }
});

// GET /components/:id - Single component details
router.get("/:id", async (c) => {
  const id = c.req.param("id");
  try {
    const data = await db.query.components.findFirst({
      where: eq(components.id, id),
      with: {
        author: {
          columns: {
            password: false,
          }
        },
      },
    });

    if (!data) return c.json({ error: "Not Found" }, 404);
    return c.json(data);
  } catch (error) {
    return c.json({ error: "Internal Server Error" }, 500);
  }
});

// POST /components - Create (Requires Auth in production)
router.post("/", zValidator("json", CreateComponentSchema), async (c) => {
  const payload = c.req.valid("json");
  // Placeholder for auth middleware
  const authorId = "placeholder-user-id"; 

  try {
    const [newComponent] = await db.insert(components).values({
      ...payload,
      authorId,
    }).returning();

    return c.json(newComponent, 201);
  } catch (error) {
    return c.json({ error: "Failed to create component" }, 500);
  }
});

export default router;
