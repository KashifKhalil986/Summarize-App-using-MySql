const jwt = require("jsonwebtoken");
 const  User = require("../models/user");
  
 module.exports = async function (req, res, next) { 

   try{ 
     const token = req.header("authorization")?.replace("Bearer ", "");
     console.log("testing token",token) 
     if (!token) { return res.status(401).json({ status: 401, error: "request rejected because no token given" }); }
    const decoded = jwt.verify(token, process.env.JWT_SECRET); 
    const user = await User.findByPk(decoded.userId); 
    if (!user) { return res.status(401).json({ status: 401, error: "user not found" }); 
  } 
  req.user = { userId: user.id, email: user.email };
   next(); 
  } 
   catch (err)

    {console.log("auth error testing",err); res.status(400).json({ status: 400, error: "invalid token.",message:err }); 
   
  } 
  };


