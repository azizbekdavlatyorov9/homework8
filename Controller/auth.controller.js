const { read_file, write_file } = require("../fs/file-manager")
const bcrypt = require("bcryptjs")
const uuid = require("uuid")
const jwt = require("jsonwebtoken")

const register = async (req, res ) => {
  try{
    const { username, password, email} = req.body

    const users = read_file("users.json")
    const foundedUser = users.find((user) => user.email === email)

    if(foundedUser){
      return res.status(400).json({
        message: "User already exists"
      })
    }


    const hashPassword = await bcrypt.hash(password, 10) 

    users.push({
      id:uuid.v4(),
      username,
      email,
      role: "user",
      password: hashPassword
    })

    write_file("users.json", users)

    if(!username || !password || !email){
      return res.status(400).json({
        message: "Username email and password are required"
      })
    }

    res.status(201).json({
      message: "Registered"
    })

  }catch(error){
    res.status(500).json({
      message: error.message })
  }
}



const login = async (req, res ) => {
  try{
    const { email, password} = req.body

    const users = read_file("users.json")
    const foundedUser = users.find((user) => user.email === email)

    if(!foundedUser){
      return res.status(404).json({
        message: "User not found"
      })
    }
    const decode = await bcrypt.compare(password, foundedUser.password)

    if(decode){
      const payload = {
        id: foundedUser.id,
        email: foundedUser.email,
        role: foundedUser.role
      }

      const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "5d" })
      
      return res.status(200).json({
        message: "Success",
        token
      })
    }else{
      res.status(401).json({
        message: "Wrong password"
      })
    }


  }catch(error){
    res.status(500).json({
      message: error.message })
  }
}

module.exports = {
  register,
  login
}