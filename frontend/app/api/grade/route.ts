import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir, readFile, rm } from "fs/promises";
import path from "path";
import { spawn } from "child_process";
import { randomUUID } from "crypto";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  // Create unique temp directory path
  const tempDir = path.join(process.cwd(), "tmp", randomUUID());
  
  try {
    // Create directory structure (recursive)
    await mkdir(tempDir, { recursive: true });

    const formData = await req.formData();
    const studentScript = formData.get("studentScript") as File;
    const memo = formData.get("memo") as File;

    if (!studentScript || !memo) {
      throw new Error("Both student script and memo files are required");
    }

    // Generate safe filenames
    const getSafeFilename = (file: File) => {
      const ext = path.extname(file.name);
      return `${randomUUID()}${ext}`;
    };

    const studentFilename = getSafeFilename(studentScript);
    const memoFilename = getSafeFilename(memo);

    const studentPath = path.join(tempDir, studentFilename);
    const memoPath = path.join(tempDir, memoFilename);
    const outputPath = path.join(tempDir, "graded_results.xlsx");

    // Save files
    await Promise.all([
      writeFile(studentPath, Buffer.from(await studentScript.arrayBuffer())),
      writeFile(memoPath, Buffer.from(await memo.arrayBuffer()))
    ]);

    // Run Python grading
    const pythonProcess = spawn("python", [
      path.join(process.cwd(), "services", "grade_cli.py"),
      studentPath,
      memoPath,
      outputPath
    ]);

    await new Promise<void>((resolve, reject) => {
      pythonProcess.on("close", (code) => {
        code === 0 ? resolve() : reject(new Error(`Python exited with code ${code}`));
      });
      pythonProcess.on("error", reject);
    });

    // Return the result
    const result = await readFile(outputPath);
    return new NextResponse(result, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": "attachment; filename=graded_results.xlsx"
      }
    });

  } catch (error) {
    console.error("Grading failed:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Grading failed" },
      { status: 500 }
    );
  } finally {
    // Cleanup temp directory
    await rm(tempDir, { recursive: true, force: true }).catch(console.error);
  }
}