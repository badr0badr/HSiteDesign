export interface AddExamForStudent {
    studentId:string;
    department:string
    examType: string;
}
export interface AddExamForGrade {
    grade:string;
    department:string
    examType: string;
}
export interface GetStudentsView {
    id:string;
    name:string
    lastResult: number;
    averageScore: number;
    progress: number;
}
export interface AllExamResultView {
    id:string;
    studentId:string;
    studentName:string;
    department:string;
    timein:string;
    timeOut:string;
    examDate:string;
    examType:string;
    duration: number;
    totalResult: number;
    increment: number;
}
export interface AddExamForRandomView {
    grade:string;
    examType: string;
    duration: number;
    department:string;
    examData: examDataView[];
}
export interface examDataView {
    department:string;
    lesson:string;
    qn: number;
}
export interface GetExamLessonsView {
    al:string[];
    cl:string[];
    st:string[];
    di:string[];
}