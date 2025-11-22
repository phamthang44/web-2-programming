import mongoose from "mongoose";

const VocabSchema = new mongoose.Schema(
  {
    english: {
      type: String,
      required: true,
      trim: true,
    },
    german: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    collection: "vocab",
    timestamps: true,
  }
);

export default mongoose.model("Vocab", VocabSchema);
