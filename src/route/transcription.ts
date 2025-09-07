import { Response, Request, Router } from "express";
import { createEntryDb, getEntryDb } from "../service/transaction";

const router = Router();
router.post("/transcription", async (req: Request, res: Response) => {
  try {
    const { audioUrl } = req.body;
    const record = await createEntryDb(audioUrl);
    console.log("record", record);
    return res.json({ _id: record._id });
  } catch (error) {
    console.log("Something went wrong", error);
  }
});
router.get("/transcription", async (req: Request, res: Response) => {
  try {
    const allTransations = await getEntryDb();
    res.json({ transactions: allTransations });
  } catch (error) {
    console.log("Something went wrong");
  }
});

export default router;
