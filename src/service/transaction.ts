import Transaction from "../model/transaction";

export async function createEntryDb(audioUrl: string): Promise<any> {
  const dbreq = {
    audioUrl: audioUrl,
    transcription: getAudio(audioUrl),
    createdAt: new Date(),
  };
  const dbRes = new Transaction(dbreq);
  return dbRes.save();
} //

function getAudio(url: string) {
  const audio = Math.random();

  return audio;
}
export async function getEntryDb(): Promise<any> {
  const record = await Transaction.find().sort({ createdAt: -1 });
  return record;
}
