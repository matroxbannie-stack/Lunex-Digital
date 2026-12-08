import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
    },
    category: {
      type: String,
      default: "Web Development",
      trim: true,
    },
    technologies: {
      type: [String],
      default: [],
    },
    image: {
      type: String, // image URL
      default: "",
    },
    liveLink: {
      type: String,
      default: "",
    },
    githubLink: {
      type: String,
      default: "",
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);
export default Project;
