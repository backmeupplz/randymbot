// Dependencies
import * as mongoose from 'mongoose'

// Keep strict filters: unknown fields are dropped from queries (Mongoose 7+ defaults to false)
mongoose.set('strictQuery', true)

// Connect to mongoose
mongoose.connect(process.env.MONGO)

// Get models
import { addRaffle, getRaffle, Raffle, getRaffleWithoutParticipantIds, RaffleModel } from './raffle'
// Export models
export { addRaffle, getRaffle, Raffle, getRaffleWithoutParticipantIds, RaffleModel }
