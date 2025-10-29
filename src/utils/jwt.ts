import jwt, { JwtPayload } from 'jsonwebtoken'

export const generateJWT = (payload : JwtPayload) =>{
const token = jwt.sign(payload, process.env.JWT_SECRET, {
algorithm: 'HS256',
    expiresIn: '30d'
} )
return token
}