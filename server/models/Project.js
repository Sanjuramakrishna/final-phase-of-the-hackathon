import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  research: [{ type: String }],
  transcripts: [{ text: { type: String }, timestamp: { type: String } }],
  scripts: [{ scene: { type: String }, content: { type: String } }],
  storyboard: [{ scene: { type: String }, notes: { type: String } }],
  comments: [{ user: { type: String }, message: { type: String } }],
}, { timestamps: true });

const Project = mongoose.model("Project", ProjectSchema);

export default Project;