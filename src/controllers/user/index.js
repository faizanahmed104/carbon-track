const UserModel = require("../../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.signin = async (req, res) => {
  try {
    let token;
    let { email, password } = req.body;
    email = email.toLowerCase();
    if (!email || !password) {
      return res.status(404).send("Enter Your Credentials");
    }
    const userLogin = await UserModel.findOne({ email });
    if (userLogin) {
      console.log(userLogin);
      const passwordMatch = await bcrypt.compare(password, userLogin.password);
      if (passwordMatch) {
        token = await userLogin.generateAuthToken();
        console.log(token);
        return res.status(200).send({
          message: "Login Successfully",
          user: userLogin,
          accessToken: token,
        });
      } else if (!passwordMatch) {
        return res
          .status(400)
          .send("Invalid Username/Password. Please Enter a valid Credentials.");
      }
    } else {
      return res.status(404).send("User doesn't exist");
    }
  } catch (error) {
    res.send(error);
  }
};

exports.signup = async (req, res) => {
  let {
    name,
    // companyName,
    email,
    password,
    // confirmPassword,
    // purchaseId,
  } = req.body;
  email = email.toLowerCase();

  console.log(email);
  // userrole = userrole.toLowerCase();
  if (
    !name ||
    !email ||
    // !userrole ||
    !password
    // !companyName ||
    // !purchaseId
  ) {
    return res.status(404).send("Enter All the fields.");
  } else if (!email.includes("@")) {
    return res.status(404).send("Please Enter Valid Email or Username.");
  }
  try {
    const existUser = await UserModel.findOne({
      $or: [{ email }],
    });
    if (existUser) {
      return res.status(400).send("Email or Username is already exists.");
    } else {
      await UserModel({
        name,
        // companyName,
        email,
        password,
        // purchaseId,
      }).save();
      res.status(200).send("New User Created Successfully");
    }
  } catch (err) {
    console.error(err);
  }
};

exports.logout = async (req, res) => {
  try {
    const accessToken = req.headers.authorization.split(" ")[1];
    const tokenRemove = await UserModel.findOneAndUpdate(
      { token: accessToken },
      { $set: { token: "" } }
    );
    res.status(200).send({ message: "Logout Successfully" });
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.passowrdResetRequest = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).send("User not found");
    }
    const resetToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    res.json({ resetUrl });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

exports.passowrdReset = async (req, res) => {
  const { token, newPassword } = req.body;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await UserModel.findById(decoded.userId);
    if (!user) {
      return res.status(400).send("User not found");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();
    res.send("Password reset successful.");
  } catch (err) {
    console.error(err);
    res.status(400).send("Invalid or expired token");
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.find({});
    res.status(200).json(users);
  } catch (error) {
    res.status(500).send(error);
  }
};
