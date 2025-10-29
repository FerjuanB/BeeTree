import {CorsOptions} from 'cors'

export const corsConfig : CorsOptions= {
    origin: function(origin, callback){
       if(origin === process.env.CLIENT_URL || process.env.LOCAL_CLIENT_URL){
        callback(null, true)
       }else{
        callback(new Error('Origin not allowed by CORS'))
       }
    }
}