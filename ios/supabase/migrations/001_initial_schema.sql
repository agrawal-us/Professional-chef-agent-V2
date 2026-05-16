-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── Users ──────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id                  uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  email               text NOT NULL UNIQUE,
  dietary_flags       text[] DEFAULT '{}',
  skill_level         text DEFAULT 'beginner'
                        CHECK (skill_level IN ('beginner','intermediate','advanced','professional')),
  cuisine_preferences text[] DEFAULT '{}',
  created_at          timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read/write own row"
  ON users FOR ALL
  USING (auth.uid() = id);

-- ── Recipes ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS recipes (
  id           uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  title        text NOT NULL,
  cuisine      text,
  difficulty   text DEFAULT 'easy'
                 CHECK (difficulty IN ('easy','medium','hard')),
  cook_time    int NOT NULL DEFAULT 0,
  steps        jsonb NOT NULL DEFAULT '[]',
  ingredients  jsonb NOT NULL DEFAULT '[]',
  avg_rating   float NOT NULL DEFAULT 0,
  rating_count int   NOT NULL DEFAULT 0,
  is_active    boolean NOT NULL DEFAULT true,
  created_at   timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Recipes are publicly readable"
  ON recipes FOR SELECT
  USING (is_active = true);

-- ── Sessions ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS sessions (
  id          uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  ingredients jsonb NOT NULL DEFAULT '[]',
  recipe_id   uuid REFERENCES recipes(id) ON DELETE SET NULL,
  status      text NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending','cooking','completed','abandoned')),
  created_at  timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own sessions"
  ON sessions FOR ALL
  USING (auth.uid() = user_id);

-- ── Feedback ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS feedback (
  id          uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id  uuid REFERENCES sessions(id) ON DELETE CASCADE NOT NULL,
  recipe_id   uuid REFERENCES recipes(id) ON DELETE CASCADE NOT NULL,
  user_id     uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  rating      int NOT NULL CHECK (rating BETWEEN 1 AND 5),
  notes       text,
  photo_url   text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own feedback"
  ON feedback FOR ALL
  USING (auth.uid() = user_id);

-- ── Function: update recipe avg_rating on feedback insert ──────────────────
CREATE OR REPLACE FUNCTION update_recipe_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE recipes
  SET
    avg_rating   = (SELECT AVG(rating) FROM feedback WHERE recipe_id = NEW.recipe_id),
    rating_count = (SELECT COUNT(*)    FROM feedback WHERE recipe_id = NEW.recipe_id)
  WHERE id = NEW.recipe_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_feedback_insert
  AFTER INSERT ON feedback
  FOR EACH ROW EXECUTE PROCEDURE update_recipe_rating();

-- ── Indexes ────────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_sessions_user_id   ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_status    ON sessions(status);
CREATE INDEX IF NOT EXISTS idx_feedback_recipe_id ON feedback(recipe_id);
CREATE INDEX IF NOT EXISTS idx_feedback_user_id   ON feedback(user_id);
CREATE INDEX IF NOT EXISTS idx_recipes_cuisine    ON recipes(cuisine);
CREATE INDEX IF NOT EXISTS idx_recipes_difficulty ON recipes(difficulty);
