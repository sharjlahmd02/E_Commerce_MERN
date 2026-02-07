import express from 'express'
import { loginUser, loginAdmin, registerUser } from '../controllers/usersController.js'

//initialized the express router
const router = express.Router()

//Routes
router.post('/register' , registerUser)
router.post('/login' , loginUser)
router.post('/admin' , loginAdmin)


export default router;