const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: false,
    },
    password: {
      type: String,
      required: true,
    },
    image: {
      public_id: {
        type: String,
        required: false,
      },
      url: {
        type: String,
        required: false,
      },
    },
    roleId: {
      type: String,
      required: false,
    },
    status: {
      type: String,
      required: false,
      default: "ACTIVE",
    },
    isVerified: {
      type: Boolean,
      required: false,
      default: false,
    },
    // token: {
    //   type: String,
    //   required: false,
    // },
  },
  {
    timestamps: true,
  }
);

// Hashing the password fields
UserSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 12);
  }
  next();
});

// Token is creating
UserSchema.methods.generateAuthToken = async function () {
  try {
    // creating the token for the user and save it in a database
    // jwt.sign(payload(uniqueId()), secretKey or Privatekey, )
    let tokenCreated = jwt.sign({ _id: this._id }, process.env.JWT_SECRET);
    this.token = tokenCreated;
    // this.tokens = this.tokens.concat({ token: tokenCreated });
    await this.save();
    return tokenCreated;
  } catch (err) {
    console.log(err);
  }
};

const UserModel = mongoose.model("user", UserSchema);
module.exports = UserModel;
