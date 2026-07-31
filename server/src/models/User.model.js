import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },

    role: {
      type: String,
      enum: ["superadmin", "admin", "student"],
      default: "student",
    },

    phone: {
      type: String,
      trim: true,
    },

    department: {
      type: String,
      trim: true,
    },

    semester: {
      type: Number,
    },

    rollNumber: {
      type: String,
      trim: true,
    },

    /* =========================
          Profile Picture
    ========================= */

    avatarUrl: {
      type: String,
      default: "",
    },

    avatarPublicId: {
      type: String,
      default: "",
      index: true,
    },

    /* =========================
            Skills
    ========================= */
      skills: [
  {
    type: String,
    trim: true,
  },
],
    
   /* =========================
        About Me
========================= */

about: {
  type: String,
  default: "",
  trim: true,
  maxlength: 500,
},

/* =========================
        Interests
========================= */

interests: [
  {
    type: String,
    trim: true,
  },
],


/* =========================
        Languages
========================= */

languages: [
  {
    type: String,
    trim: true,
  },
], 

    /* =========================
            Projects
    ========================= */
  projects: [
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    github: {
      type: String,
      default: "",
      trim: true,
    },

    liveDemo: {
      type: String,
      default: "",
      trim: true,
    },

    imageUrl: {
      type: String,
      default: "",
    },

    imagePublicId: {
      type: String,
      default: "",
    },

    technologies: [
      {
        type: String,
        trim: true,
      },
    ],
  },
],
    /* =========================
             Resume
    ========================= */

    resumeUrl: {
      type: String,
      default: "",
    },

    /* =========================
          Social Links
    ========================= */
socialLinks: {
  github: {
    type: String,
    default: "",
    trim: true,
  },

  linkedin: {
    type: String,
    default: "",
    trim: true,
  },

  portfolio: {
    type: String,
    default: "",
    trim: true,
  },

  leetcode: {
    type: String,
    default: "",
    trim: true,
  },

  codeforces: {
    type: String,
    default: "",
    trim: true,
  },

  codechef: {
    type: String,
    default: "",
    trim: true,
  },

  hackerrank: {
    type: String,
    default: "",
    trim: true,
  },
},
  
    /* =========================
          Authentication
    ========================= */

    isEmailVerified: {
      type: Boolean,
      default: false,
    },

    emailVerificationToken: {
      type: String,
      select: false,
    },

    emailVerificationExpiry: {
      type: Date,
      select: false,
    },

    passwordResetToken: {
      type: String,
      select: false,
    },

    passwordResetExpiry: {
      type: Date,
      select: false,
    },

    refreshToken: {
      type: String,
      select: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

/* =========================
      Password Hash
========================= */

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }

  this.password = await bcrypt.hash(this.password, 12);

  next();
});

/* =========================
      Compare Password
========================= */

userSchema.methods.isPasswordCorrect = async function (
  candidatePassword
) {
  return bcrypt.compare(
    candidatePassword,
    this.password
  );
};

/* =========================
      Access Token
========================= */

userSchema.methods.generateAccessToken =
  function () {
    return jwt.sign(
      {
        _id: this._id,
        email: this.email,
        role: this.role,
      },
      process.env.ACCESS_TOKEN_SECRET,
      {
        expiresIn:
          process.env.ACCESS_TOKEN_EXPIRY ||
          "15m",
      }
    );
  };

/* =========================
      Refresh Token
========================= */

userSchema.methods.generateRefreshToken =
  function () {
    return jwt.sign(
      {
        _id: this._id,
      },
      process.env.REFRESH_TOKEN_SECRET,
      {
        expiresIn:
          process.env.REFRESH_TOKEN_EXPIRY ||
          "7d",
      }
    );
  };

/* =========================
    Profile Completion
========================= */

userSchema.methods.profileCompletion =
  function () {
   const fields = [
  this.phone,
  this.department,
  this.semester,
  this.rollNumber,
  this.avatarUrl,
  this.resumeUrl,
  this.about,
  this.socialLinks?.github,
  this.socialLinks?.linkedin,
  this.socialLinks?.portfolio,
  this.socialLinks?.leetcode,
  this.socialLinks?.codeforces,
  this.socialLinks?.codechef,
  this.socialLinks?.hackerrank,
];

   const filled =
  fields.filter(Boolean).length +
  (this.skills?.length ? 1 : 0) +
  (this.interests?.length ? 1 : 0) +
  (this.languages?.length ? 1 : 0) +
  (this.projects?.length ? 1 : 0);

return Math.round(
  (filled / (fields.length + 4)) * 100
); 
  };

const User = mongoose.model("User", userSchema);

export default User;