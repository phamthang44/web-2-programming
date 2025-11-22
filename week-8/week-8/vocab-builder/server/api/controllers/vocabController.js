import Vocab from "../models/vocabModel.js";

export const getAllVocab = async (req, res) => {
  try {
    const vocabs = await Vocab.find();
    res.json(vocabs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getVocabById = async (req, res) => {
  try {
    const vocab = await Vocab.findById(req.params.id);
    if (!vocab) return res.status(404).json({ message: "Not found" });
    res.json({ data: vocab });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createVocab = async (req, res) => {
  const vocab = new Vocab({
    english: req.body.english,
    german: req.body.german,
  });

  try {
    const newVocab = await vocab.save();
    res.status(201).json(newVocab);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateVocab = async (req, res) => {
  try {
    const vocab = await Vocab.findById(req.params.id);
    if (!vocab) return res.status(404).json({ message: "Not found" });

    if (req.body.english) vocab.english = req.body.english;
    if (req.body.german) vocab.german = req.body.german;

    const updatedVocab = await vocab.save();
    res.json(updatedVocab);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteVocab = async (req, res) => {
  try {
    await Vocab.findByIdAndDelete(req.params.id);
    res.json({ message: "✅ Vocab deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
