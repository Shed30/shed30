import type { Metadata } from "next";
import { projects } from "../../data";
import ProjectPage from "../ProjectPage";

export const metadata: Metadata = { title: "Bailie & Eve" };

export default function BailieAndEve() {
  return <ProjectPage p={projects["bailie-and-eve"]} />;
}
