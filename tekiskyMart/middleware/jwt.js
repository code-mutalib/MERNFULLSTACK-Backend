import jwt from "jsonwebtoken";

export const createJWT = (email) => {
  const token = jwt.sign({ email: email }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
  return token;
};

// export const verify = (req, res, next) => {
//      const bearerHeader = req.headers.authorization
//      const token = bearerHeader.split(" ")[1];
//      const decode = jwt.verify(token, process.env.JWT_SECRET)
//      req.user = decode
//      next()
// }
