import connectDB from "@/app/lib/connectDB";
import Project from "@/app/models/ProjectSchema";
import { auth } from "@clerk/nextjs/server";
import { Search } from "@mui/icons-material";
import { request } from "http";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" });
    }

    const { title, icon, tasks = [] } = await request.json();

    await connectDB();

    const project = new Project({
      id: uuidv4(),
      title,
      icon: icon || "LibraryBooks",
      clerkUserId: userId,
      createdAt: new Date(),
      updatedAt: new Date(),
      tasks: tasks.map((task: any) => ({
        ...task,
        id: uuidv4(),
        projectName: title,
        status: task.status || "In progress",
        priority: task.priority || "Medium",
        createdAt: new Date(),
        updatedAt: new Date(),
      })),
    });

    const savedProject = await project.save();

    return NextResponse.json({ project: savedProject }, { status: 201 });
  } catch (error) {
    console.log("/api/projects:", error);

    return NextResponse.json(
      { message: "Failed to create the project" },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    console.log("[Get] Request received");

    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    console.log("[GET] connecting to MongoDB...");

    await connectDB();

    console.log("[GET] connection completly");

    const projects = await Project.find({ clerkUserId: userId });

    console.log("[GET] Projects retrieved: ", projects.length);

    return NextResponse.json({ projects });
  } catch (error) {
    console.error("GET /api/projects error:", error);

    return NextResponse.json(
      { message: "Failed to get projects" },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { projectId, projectName, icon, tasks } = await request.json();

    // console.log(projectId, projectName);

    if (!projectId || !projectName) {
      return NextResponse.json(
        { message: "Project ID and project name are required." },
        { status: 400 },
      );
    }

    await connectDB();

    const updatedProject = await Project.findOneAndUpdate(
      {
        id: projectId,
        clerkUserId: userId,
      },
      {
        title: projectName,
        icon: icon || "LibraryBook",
        tasks: (tasks || []).map((task: any) => ({
          ...task,
          projectName,
        })),
        updatedAt: new Date(),
      },
      { new: true, runValidators: true },
    );

    if (!updatedProject) {
      return NextResponse.json(
        { message: "Project not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ project: updatedProject });
  } catch (error) {
    console.error("[PUT] /api/projects: ", error);

    return NextResponse.json({ message: "Failet to update the project" });
  }
}

export async function DELETE(request: Request) {
  try {
    const { userId } = await auth();

    const url = new URL(request.url);
    const projectId = url.searchParams.get("projectId");

    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" });
    }

    await connectDB();

    const project = await Project.findOneAndDelete({
      id: projectId,
      clerkUserId: userId,
    });

    if (!project) {
      return NextResponse.json(
        { message: "Project not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error("[DELETE] /api/projects", error);

    return NextResponse.json(
      { message: "Failed to delete the project" },
      { status: 500 },
    );
  }
}
