export interface userTokenClaims {
id:string;
}

export interface LogIn {
id:string;
password:string;
}
export interface User {
id:string;
name:string;
role:string;
}
export interface UserResponse {
id:string;
name:string;
role:string;
token:string;
}
export interface Student {
id:string;
name:string;
token:string;
}

export interface UserClaims {
id:string;
role:string;
}
export interface StudentClaims {
id:string;
name:string;
}