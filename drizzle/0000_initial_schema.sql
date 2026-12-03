CREATE TABLE IF NOT EXISTS "users" (
  "id" serial PRIMARY KEY NOT NULL,
  "username" text NOT NULL,
  "name" text NOT NULL,
  "password_hash" text,
  "token" text,
  CONSTRAINT "users_username_unique" UNIQUE("username"),
  CONSTRAINT "users_token_unique" UNIQUE("token")
);

CREATE TABLE IF NOT EXISTS "blogs" (
  "id" serial PRIMARY KEY NOT NULL,
  "title" text NOT NULL,
  "author" text NOT NULL,
  "url" text NOT NULL,
  "likes" integer DEFAULT 0 NOT NULL,
  "user_id" integer
);

DO $$ BEGIN
  ALTER TABLE "blogs" ADD CONSTRAINT "blogs_user_id_users_id_fk"
    FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "reading_list" (
  "id" serial PRIMARY KEY NOT NULL,
  "user_id" integer NOT NULL,
  "blog_id" integer NOT NULL,
  "read" boolean DEFAULT false NOT NULL
);

DO $$ BEGIN
  ALTER TABLE "reading_list" ADD CONSTRAINT "reading_list_user_id_users_id_fk"
    FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  ALTER TABLE "reading_list" ADD CONSTRAINT "reading_list_blog_id_blogs_id_fk"
    FOREIGN KEY ("blog_id") REFERENCES "blogs"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE UNIQUE INDEX IF NOT EXISTS "reading_list_user_blog_unique"
  ON "reading_list" ("user_id", "blog_id");
