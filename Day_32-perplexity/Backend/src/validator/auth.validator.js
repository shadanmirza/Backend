import { body, validationResult } from "express-validator";

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

export const registerValidator = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username is required")
    .isLength({ min: 3, max: 30 })
    .withMessage("Username must be between 3 and 30 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),

  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,}$/)
    .withMessage("Password must contain at least 1 uppercase letter, 1 number, and 1 special character"),

  validate
];

export const loginValidator = [
  body("identifier")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Username or email cannot be empty"),

  body("email")
    .optional()
    .trim()
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),

  body("username")
    .optional()
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage("Username must be between 3 and 30 characters"),

  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required"),

  body()
    .custom((value, { req }) => {
      const { identifier, email, username } = req.body;
      if (!identifier?.trim() && !email?.trim() && !username?.trim()) {
        throw new Error("Username or email is required");
      }
      return true;
    }),
    
  validate
];