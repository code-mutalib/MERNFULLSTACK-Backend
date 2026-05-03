export const login = (req, res) => {
     const { username, password } = req.body;
     console.log(username)
     console.log(password)
     if (username === "admin" && password === "admin123"){
          res.status(200).send("Login Successful!");
     }else{
          res.status(401).send("Invalid Credentials");
     }
}