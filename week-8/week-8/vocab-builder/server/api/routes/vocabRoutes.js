import * as vocabController from "../controllers/vocabController.js";

export default function (app) {
  app.get("/api/vocabs", vocabController.getAllVocab);
  app.get("/api/vocabs/:id", vocabController.getVocabById);
  app.post("/api/vocabs", vocabController.createVocab);
  app.put("/api/vocabs/:id", vocabController.updateVocab);
  app.delete("/api/vocabs/:id", vocabController.deleteVocab);
}
