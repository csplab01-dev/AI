-- 1. todos 테이블 생성
CREATE TABLE IF NOT EXISTS todos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content TEXT NOT NULL,
    difficulty TEXT NOT NULL CHECK (difficulty IN ('쉬움', '중간', '어려움')),
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. RLS 활성화
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

-- 3. 모든 작업(CRUD)에 대해 익명 사용자 접근 허용 (테스트용)
-- SELECT 정책
CREATE POLICY "Allow public select" ON todos FOR SELECT USING (true);

-- INSERT 정책
CREATE POLICY "Allow public insert" ON todos FOR INSERT WITH CHECK (true);

-- UPDATE 정책
CREATE POLICY "Allow public update" ON todos FOR UPDATE USING (true);

-- DELETE 정책
CREATE POLICY "Allow public delete" ON todos FOR DELETE USING (true);
