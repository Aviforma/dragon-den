import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { sampleDragons } from "./sample-dragons";
import type { Dragon, DragonWithOwner, OwnerProfile } from "./types";

/**
 * Data access for public pages.
 * If Supabase env vars are set, reads from the database (row-level security makes sure only
 * public dragon fields and APPROVED owner content come back). Otherwise uses sample data.
 */

function supabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

const DRAGON_COLUMNS =
  "slug, name, favorite_snack, personality, description, portrait_url, second_photo_url, color_primary, color_secondary, color_detail, status, etsy_url";

interface DragonRow {
  slug: string;
  name: string;
  favorite_snack: string;
  personality: string;
  description: string;
  portrait_url: string | null;
  second_photo_url: string | null;
  color_primary: string;
  color_secondary: string;
  color_detail: string;
  status: "available" | "adopted";
  etsy_url: string | null;
}

function fromRow(r: DragonRow): Dragon {
  return {
    slug: r.slug,
    name: r.name,
    favoriteSnack: r.favorite_snack,
    personality: r.personality,
    description: r.description,
    portraitUrl: r.portrait_url,
    secondPhotoUrl: r.second_photo_url,
    palette: { primary: r.color_primary, secondary: r.color_secondary, detail: r.color_detail },
    status: r.status,
    etsyUrl: r.etsy_url,
  };
}

function stripOwner({ owner: _owner, ...dragon }: DragonWithOwner): Dragon {
  return dragon;
}

export async function listDragons(): Promise<Dragon[]> {
  const db = supabase();
  if (!db) return sampleDragons.map(stripOwner);
  const { data, error } = await db.from("dragons").select(DRAGON_COLUMNS).order("name");
  if (error) throw error;
  return (data as DragonRow[]).map(fromRow);
}

export async function getDragon(slug: string): Promise<DragonWithOwner | null> {
  const db = supabase();
  if (!db) return sampleDragons.find((d) => d.slug === slug) ?? null;

  const { data, error } = await db
    .from("dragons")
    .select(`id, ${DRAGON_COLUMNS}`)
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const row = data as DragonRow & { id: string };

  // RLS only returns approved profiles and photos to the public.
  const [{ data: profile }, { data: photos }] = await Promise.all([
    db.from("owner_profiles").select("display_name, bio").eq("dragon_id", row.id).maybeSingle(),
    db
      .from("owner_photos")
      .select("id, storage_path, caption")
      .eq("dragon_id", row.id)
      .order("created_at")
      .limit(20),
  ]);

  let owner: OwnerProfile | null = null;
  if (profile) {
    owner = {
      displayName: profile.display_name,
      bio: profile.bio ?? "",
      photos: (photos ?? []).map((p) => ({
        id: p.id,
        url: db.storage.from("owner-photos").getPublicUrl(p.storage_path).data.publicUrl,
        caption: p.caption,
      })),
    };
  }
  return { ...fromRow(row), owner };
}
