export interface GetExamViews {
    id: number;
    studentId: string;
    examType: string;
    isFinsh: boolean;
    studentName: string;
    lastQuestion: number;
    hours: number;
    minutes: number;
    seconds: number;
    totalSeconds: number;
    questionCount: number;
    questionPaths: string[];
}
export interface SendExamViews {
    id: number;
    token: string;
    studentId: string;
}
export interface SendExamAnswer {
    examId: number;
    studentId: string;
    answer: string;
    questionNumber: number;
}
export interface EnterExamView {
    id: string;
    examType: string;
}
export interface ExamTableReview {
    id: number;
    department: string;
    examType: string;
    result: number;
}
export interface ExamReview {
    questionNumber: number;
    path: string;
    studentAnswer: string;
    mainAnswer: string;
    isTrue: boolean;
}