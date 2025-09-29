import { pool } from './database.js'
import './dotenv.js'
import mineralData from '../data/minerals.js'

const createMineralsTable = async () => {
    const createTableQuery = `
        DROP TABLE IF EXISTS minerals;

        CREATE TABLE IF NOT EXISTS minerals (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            description TEXT NOT NULL,
            sellPrice VARCHAR(10) NOT NULL,
            location TEXT[] NOT NULL,
            usedIn TEXT[] NOT NULL,
            image VARCHAR(255) NOT NULL
        )
    `

    try {
        const res = await pool.query(createTableQuery)
        console.log('🎉 minerals table created successfully')
    } catch (err) {
        console.error('⚠️ error creating minerals table', err)
 
    }
}

const seedMineralsTable = async () => {
    await createMineralsTable()

    mineralData.forEach((mineral) => {
        const insertQuery = {
            text: `INSERT INTO minerals
                        (name, description, sellPrice, location, usedIn, image)
                        VALUES ($1, $2, $3, $4, $5, $6)
            ` 
        }

        const values = [
            mineral.name,
            mineral.description,
            mineral.sellPrice,
            mineral.location,
            mineral.usedIn,
            mineral.image
        ]

        pool.query(insertQuery, values, (err, res) => {
            if (err) {
                console.error('⚠️ error inserting mineral', err)
                return
            }
            console.log(`✅ ${mineral.name} added successfully`)
        })
    })
}

seedMineralsTable()
