import { Document, model, Schema } from "mongoose";

export interface ITransaction extends Document {
  audioUrl: String;
  transcription: String;
  createdAt: Date;
}
const trasactionSchema = new Schema({});

export default model<ITransaction>("Transaction", trasactionSchema);
