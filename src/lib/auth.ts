import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET ||
  "secure_bank_training_2026";

export interface JwtPayload {
  userId: string;
  email: string;
}

export function generateToken(
  userId: string,
  email: string
) {
  return jwt.sign(
    {
      userId,
      email,
    },
    JWT_SECRET,
    {
      expiresIn: "1d",
    }
  );
}

export function verifyToken(
  token: string
): JwtPayload | null {
  try {
    const decoded =
      jwt.verify(
        token,
        JWT_SECRET
      ) as JwtPayload;

    return decoded;
  } catch {
    return null;
  }
}