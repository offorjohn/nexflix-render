
export  async function signup(req, res) {
  res.send("Signup route");
}

export async function login(req, res) {
  res.send('Logi')
}


router.get("/signup", (req, res) => {
  res.send("Signup route!");
});

module.exports = router;
