import { Injectable, CanActivate, ExecutionContext } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Role } from "../enums/role.enum";
import { Role_Key } from "../decorators/roles.decorator";

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private readonly reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean {
        const roles = this.reflector.getAllAndOverride<Role[]>(Role_Key, [
            context.getHandler(),
            context.getClass()
        ])

        if (!roles || roles.length === 0) return true;

        const { user } = context.switchToHttp().getRequest();
        return roles.includes(user?.role);
    }
}