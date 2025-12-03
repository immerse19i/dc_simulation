// ===== 학생 데이터 (20명) =====
const students = [
    { id: 1, name: "김민준" },
    { id: 2, name: "이서연" },
    { id: 3, name: "박지호" },
    { id: 4, name: "최수빈" },
    { id: 5, name: "정예준" },
    { id: 6, name: "강하은" },
    { id: 7, name: "조현우" },
    { id: 8, name: "윤서아" },
    { id: 9, name: "임도윤" },
    { id: 10, name: "한지우" },
    { id: 11, name: "오승민" },
    { id: 12, name: "신유나" },
    { id: 13, name: "류준서" },
    { id: 14, name: "문채원" },
    { id: 15, name: "황시우" },
    { id: 16, name: "안소희" },
    { id: 17, name: "송민서" },
    { id: 18, name: "전예린" },
    { id: 19, name: "권동현" },
    { id: 20, name: "배수현" }
];

// ===== 교재 데이터 (10개) =====
const products = [
    { id: 1, name: "수능완성 국어영역", subject: "국어", price: 18000 },
    { id: 2, name: "수능특강 영어영역", subject: "영어", price: 16500 },
    { id: 3, name: "수능완성 수학영역(미적분)", subject: "수학", price: 19000 },
    { id: 4, name: "수능완성 수학영역(확통)", subject: "수학", price: 17500 },
    { id: 5, name: "EBS 수능특강 한국사", subject: "한국사", price: 9500 },
    { id: 6, name: "수능완성 사회탐구(생윤)", subject: "사회", price: 12000 },
    { id: 7, name: "수능특강 과학탐구(물리학)", subject: "과학", price: 14500 },
    { id: 8, name: "수능특강 과학탐구(화학)", subject: "과학", price: 14500 },
    { id: 9, name: "N제 국어 실전모의고사", subject: "국어", price: 22000 },
    { id: 10, name: "N제 수학 실전모의고사", subject: "수학", price: 24000 }
];

// ===== 학원비 데이터 =====
const tuitionTypes = {
    monthly: { name: "월 수업료", price: 300000, desc: "1개월 기준" },
    quarterly: { name: "분기 수업료", price: 850000, desc: "3개월 (5만원 할인)" },
    yearly: { name: "연간 수업료", price: 3200000, desc: "12개월 (40만원 할인)" }
};
