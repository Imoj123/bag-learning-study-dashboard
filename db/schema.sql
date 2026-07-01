-- Create Study Groups table
CREATE TABLE study_groups (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Students table
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    group_id INTEGER NOT NULL REFERENCES study_groups(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Activity type enum
CREATE TYPE activity_type AS ENUM (
    'lesson_completed',
    'quiz_attempted',
    'note_added'
);

-- Create Activities table
CREATE TABLE activities (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    type activity_type NOT NULL,
    score INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW(),

    CHECK (
        (type = 'quiz_attempted' AND score BETWEEN 0 AND 100)
        OR
        (type <> 'quiz_attempted' AND score IS NULL)
    )
);