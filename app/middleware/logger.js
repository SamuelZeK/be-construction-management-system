function logger(req, res, next) {
  //   console.log(req);
  console.log(req.url);
  next();
}

export default logger;
