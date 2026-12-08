import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";
import {
  sendVerificationEmail,
  sendResetEmail,
  sendWelcomeEmail,
} from "../utils/sendEmail.js";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatar: user.avatar,
  isVerified: user.isVerified,
  authProvider: user.authProvider,
});

// @desc  Register a new user (sends verification OTP)
// @route POST /api/users/register
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    let user = await User.findOne({ email: normalizedEmail }).select(
      "+verifyOtp +verifyOtpExpire"
    );

    // Already registered & verified
    if (user && user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "An account with this email already exists. Please log in.",
      });
    }

    // Existing but unverified -> update + resend
    if (user && !user.isVerified) {
      user.name = name;
      user.password = password;
    } else {
      user = new User({ name, email: normalizedEmail, password });
    }

    const otp = user.generateOtp("verify", 10);
    await user.save();
    await sendVerificationEmail(normalizedEmail, name, otp);

    res.status(201).json({
      success: true,
      message: "Account created! Check your email for the verification code.",
      email: normalizedEmail,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Verify email with OTP
// @route POST /api/users/verify-email
export const verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res
        .status(400)
        .json({ success: false, message: "Email and code are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+verifyOtp +verifyOtpExpire"
    );
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    if (user.isVerified) {
      return res
        .status(400)
        .json({ success: false, message: "Email already verified" });
    }
    if (!user.checkOtp(otp, "verify")) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid or expired code" });
    }

    user.isVerified = true;
    user.verifyOtp = undefined;
    user.verifyOtpExpire = undefined;
    await user.save();

    sendWelcomeEmail(user.email, user.name).catch(() => {});

    res.json({
      success: true,
      message: "Email verified successfully!",
      token: generateToken(user._id),
      user: publicUser(user),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Resend verification OTP
// @route POST /api/users/resend-otp
export const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() }).select(
      "+verifyOtp +verifyOtpExpire"
    );
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    if (user.isVerified) {
      return res
        .status(400)
        .json({ success: false, message: "Email already verified" });
    }
    const otp = user.generateOtp("verify", 10);
    await user.save();
    await sendVerificationEmail(user.email, user.name, otp);
    res.json({ success: true, message: "A new code has been sent." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Login
// @route POST /api/users/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+password +verifyOtp +verifyOtpExpire"
    );

    if (!user || !(await user.matchPassword(password))) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    // Admins are pre-trusted — skip the email verification requirement
    if (user.role !== "admin" && !user.isVerified) {
      const otp = user.generateOtp("verify", 10);
      await user.save();
      await sendVerificationEmail(user.email, user.name, otp);
      return res.status(403).json({
        success: false,
        needsVerification: true,
        email: user.email,
        message: "Please verify your email. We've sent you a new code.",
      });
    }

    res.json({
      success: true,
      message: user.role === "admin" ? "Welcome, Admin!" : "Welcome back!",
      token: generateToken(user._id),
      user: publicUser(user),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Login / Signup with Google
// @route POST /api/users/google
export const googleAuth = async (req, res) => {
  try {
    const { credential } = req.body;
    if (!credential) {
      return res
        .status(400)
        .json({ success: false, message: "Missing Google credential" });
    }
    if (!process.env.GOOGLE_CLIENT_ID) {
      return res.status(500).json({
        success: false,
        message: "Google login is not configured on the server.",
      });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const { email, name, picture, sub } = payload;

    let user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      user = await User.create({
        name,
        email: email.toLowerCase(),
        avatar: picture || "",
        googleId: sub,
        authProvider: "google",
        isVerified: true,
      });
      sendWelcomeEmail(user.email, user.name).catch(() => {});
    } else {
      // Link Google to existing account
      if (!user.googleId) user.googleId = sub;
      if (!user.avatar && picture) user.avatar = picture;
      user.isVerified = true;
      await user.save();
    }

    res.json({
      success: true,
      message: "Signed in with Google",
      token: generateToken(user._id),
      user: publicUser(user),
    });
  } catch (error) {
    res
      .status(401)
      .json({ success: false, message: "Google authentication failed" });
  }
};

// @desc  Forgot password (send reset OTP)
// @route POST /api/users/forgot-password
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() }).select(
      "+resetOtp +resetOtpExpire"
    );

    // Always respond success (don't reveal which emails exist)
    if (!user) {
      return res.json({
        success: true,
        message: "If that email exists, a reset code has been sent.",
      });
    }

    if (user.authProvider === "google" && !user.password) {
      return res.status(400).json({
        success: false,
        message:
          "This account uses Google sign-in. Please log in with Google.",
      });
    }

    const otp = user.generateOtp("reset", 10);
    await user.save();
    await sendResetEmail(user.email, user.name, otp);

    res.json({
      success: true,
      message: "A reset code has been sent to your email.",
      email: user.email,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Verify reset OTP (step before setting new password)
// @route POST /api/users/verify-reset-otp
export const verifyResetOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() }).select(
      "+resetOtp +resetOtpExpire"
    );
    if (!user || !user.checkOtp(otp, "reset")) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid or expired code" });
    }
    res.json({ success: true, message: "Code verified. Set a new password." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Reset password
// @route POST /api/users/reset-password
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, password } = req.body;
    if (!password || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }
    const user = await User.findOne({ email: email?.toLowerCase() }).select(
      "+resetOtp +resetOtpExpire"
    );
    if (!user || !user.checkOtp(otp, "reset")) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid or expired code" });
    }

    user.password = password;
    user.resetOtp = undefined;
    user.resetOtpExpire = undefined;
    await user.save();

    res.json({
      success: true,
      message: "Password reset successfully! You can now log in.",
      token: generateToken(user._id),
      user: publicUser(user),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Get current logged-in user
// @route GET /api/users/me
export const getMe = async (req, res) => {
  res.json({ success: true, user: req.user });
};
