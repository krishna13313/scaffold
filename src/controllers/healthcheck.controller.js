export const healthCheck = (req, res) => {
  throw new Error("test")
  res.status(200).json({ success: true, message: "Server is running" });
};
