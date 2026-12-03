import type { Metadata } from "next";
import { projects } from "../../data";
import ProjectPage from "../ProjectPage";

export const metadata: Metadata = { title: "The Consequences" };

export default function TheConsequences() {
  return <ProjectPage p={projects["the-consequences"]} />;
}
