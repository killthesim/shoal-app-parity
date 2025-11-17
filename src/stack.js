import { StackClientApp } from "@stackframe/react";
import { useNavigate } from "react-router-dom";
// If you use React Router, uncomment the next line and the redirectMethod below
// import { useNavigate } from "react-router-dom";

export const stackClientApp = new StackClientApp({
  projectId: "f679422a-796e-48f5-a9d4-1b9e5c8497b3",
  publishableClientKey: "pck_ts2nnat76cgv9xjppsjcbc15grjx9v545ap1484gdnsx0",
  tokenStore: "cookie",
  redirectMethod: { useNavigate }, // Optional: only if using react-router-dom
});