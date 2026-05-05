import { HttpClient } from '@angular/common/http';
export interface StudentData {
    id: string;
    name: string;
}
export interface ExamViewParentResponse {
    examId: number;
    month: string;
    reportType: string;
}
export interface ReportViewParentResponse {
    month: string;
    year: number
    name: string;
    tel: string;
    studentId: string;
    hwView: string;
    hwResult: number;
    clView: string;
    clResult: number;
    examView: string;
    examResult: number;
    horizonResult: number;
    totalView: string;
    totalResult: number;
    note: string;
}
export interface PeriodicReportViewParentResponse {
    studentId: string;
    studentName: string;
    grade: string;
    hw8: number;
    cl8: number;
    hs8: number;
    exam8: number;
    total8: number;
    hw10: number;
    cl10: number;
    hs10: number;
    exam10: number;
    total10: number;
    hw11: number;
    cl11: number;
    hs11: number;
    exam11: number;
    total11: number;
    ahw: number;
    acl: number;
    ahs: number;
    aexam: number;
    atotal: number;
    total: number;
}
export interface AddStudentView {
    id: string;
    name: string;
    password: string;
    phoneNumber: string;
    parentPhoneNumber: string;
}
export interface GetGraduatedView {
    name: string;
    year: number;
    type: string;
    department: string;
    isView: boolean;
}
export interface UnSeenReportsData {
    id: string;
    name: number;
    parentPhoneNumber: string;
    month: number;
    hwResult: number;
    clResult: number;
    examResult: number;
    horizonResult: number;
    totalResult: number;
}