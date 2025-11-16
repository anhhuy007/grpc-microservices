import { Inject, Injectable } from '@nestjs/common';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { JwtService } from '../service/jwt.service';
import { Auth } from '../auth.entity';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    @Inject(JwtService)
    private readonly jwtService: JwtService;

    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: 'dev',
            ignoreExpiration: true,
        });
    }

    public async validate(payload: any): Promise<Auth | null> {
        return this.jwtService.validateUser(payload);
    }
}
