import fs from "fs";
import path from "path";

export type KnowledgeDocument = {
  id: string;
  title: string;
  filename: string;
  content: string;
};

const documentFiles = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    filename: "ai.txt"
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    filename: "machine-learning.txt"
  },
  {
    id: "cloud-computing",
    title: "Cloud Computing",
    filename: "cloud-computing.txt"
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    filename: "cybersecurity.txt"
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    filename: "software-engineering.txt"
  }
];

export function loadDocuments(): KnowledgeDocument[] {
  const dataDirectory = path.join(process.cwd(), "data");

  return documentFiles.map((document) => {
    const filePath = path.join(dataDirectory, document.filename);
    const content = fs.readFileSync(filePath, "utf-8");

    return {
      ...document,
      content
    };
  });
}
