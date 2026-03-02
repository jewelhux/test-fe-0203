import type { NextApiRequest, NextApiResponse } from "next";
import { randomUUID } from "crypto";

const handler = (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ message: "Method Not Allowed" });
    return;
  }

  res.status(200).json({ requestId: randomUUID() });
};

export default handler;
