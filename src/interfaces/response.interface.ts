import { Status } from "src/common/enums/status.enum";

export interface IRegisterRes {
    status: Status
    email: string;
    message: string;
}

export interface ILoginRes {
    status: Status
    userId: number;
    message: string;
}

export interface IVerifyOtpRes {
    status: Status
    message: string;
    AccessToken: string;
}