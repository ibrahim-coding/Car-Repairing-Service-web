import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";


@Injectable()
export class AuthService {
    constructor(private readonly AuthService:JwtService){}
    async generateToken(payload:any){
    const token =await this.AuthService.sign(payload)
    return token
    }
    async verifyToken (token:any){
    const verify =await this.AuthService.verify(token)
    if(!verify){
     throw new UnauthorizedException("you are not authorized")
    }
    return {message:"user token is valid"}
    }
}