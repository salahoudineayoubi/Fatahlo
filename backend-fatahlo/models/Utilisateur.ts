interface User {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  role: "admin";
  createdAt: Date;
}
