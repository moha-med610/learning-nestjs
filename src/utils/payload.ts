import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class Payload {
    constructor(private Jwt: JwtService) {}
    token(token: string) {
        return token.split(' ')[1];
    }

    async payload(token) {
        const decoded = await this.Jwt.verify(token, {
            secret: process.env.JWT_SECRET
        })
        return decoded;
    }
}