import { IsString, IsIn, IsOptional, IsLowercase } from "class-validator";
import { ProjectStatus } from "src/common/enums/projectStatus.enum";

export class StatusDto {
    @IsOptional()
    @IsString({ message: 'Status must be a string' })
    @IsIn([ProjectStatus.CANCELLED, ProjectStatus.COMPLETED, ProjectStatus.IN_PROGRESS, ProjectStatus.PENDING],
    { message: 'Status must be one of the following values: cancelled, completed, in_progress, pending' })
    @IsLowercase({ message: "status must be a lowercase string" })
    status: ProjectStatus;
}
