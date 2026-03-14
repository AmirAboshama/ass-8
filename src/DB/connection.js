import { MongoClient } from 'mongodb'
import { db_url_atlas ,db_name} from '../../config/config.services.js';

const client = new MongoClient(db_url_atlas);


export const db=client.db(db_name)

export async function testdbconnection() {
    
    try {
        await client.connect();
        console.log('Connected successfully to server ya 7ob');
    } catch (error) {
        console.log('Connected failed ya 8ali',error);
    
    }}