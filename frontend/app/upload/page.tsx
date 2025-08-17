"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, FileText, BookOpen, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import * as XLSX from "xlsx" 

export interface GradedResult {
  "Question number": number
  "Student answer": string
  "Memo answer": string
  "Score": number
  "Feedback"?: string
}
export default function UploadPage() {
  const [studentScript, setStudentScript] = useState<File | null>(null)
  const [memo, setMemo] = useState<File | null>(null)
  const [gradedResults, setGradedResults] = useState<GradedResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleStudentScriptUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setStudentScript(file)
    }
  }

  const handleMemoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setMemo(file)
    }
  }

   const handleSubmit = async () => {
    if (!studentScript || !memo) return

    setIsLoading(true)

    const formData = new FormData()
    formData.append("studentScript", studentScript)
    formData.append("memo", memo)

    try {
      const response = await fetch("/api/grade", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Grading failed")
      }

      const blob = await response.blob()
      
      // 1. Download Excel file (existing functionality)
      const downloadUrl = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = downloadUrl
      a.download = "graded_results.xlsx"
      document.body.appendChild(a)
      a.click()
      a.remove()

      // 2. Parse Excel to JSON
      const arrayBuffer = await blob.arrayBuffer()
      const workbook = XLSX.read(arrayBuffer, { type: "buffer" })
      const firstSheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[firstSheetName]
      
      // Convert to JSON with column name mapping
      const jsonData = XLSX.utils.sheet_to_json(worksheet) as GradedResult[]

      // 3. Store results in state
      setGradedResults(jsonData)
      console.log("Graded results:", jsonData)

      // 4. Navigate to results page with data
      router.push(`/success?data=${encodeURIComponent(JSON.stringify(jsonData))}`)      
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-foreground">Marking App</CardTitle>
          <CardDescription className="text-lg">Upload student script and marking memo to begin grading</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Student Script Upload */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">Student Script</label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
              <input
                type="file"
                id="student-script"
                className="hidden"
                accept=".pdf,.doc,.docx, .xlsx, .csv"
                onChange={handleStudentScriptUpload}
                disabled={isLoading}
              />
              <label htmlFor="student-script" className="cursor-pointer">
                <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground mb-2">
                  {studentScript ? studentScript.name : "Click to upload student script"}
                </p>
                <Button variant="outline" size="sm" type="button" disabled={isLoading}>
                  <Upload className="w-4 h-4 mr-2" />
                  Choose File
                </Button>
              </label>
            </div>
          </div>

          {/* Memo Upload */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">Marking Memo</label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
              <input
                type="file"
                id="memo"
                className="hidden"
                accept=".pdf,.doc,.docx, .xlsx, .csv"
                onChange={handleMemoUpload}
                disabled={isLoading}
              />
              <label htmlFor="memo" className="cursor-pointer">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground mb-2">
                  {memo ? memo.name : "Click to upload marking memo"}
                </p>
                <Button variant="outline" size="sm" type="button" disabled={isLoading}>
                  <Upload className="w-4 h-4 mr-2" />
                  Choose File
                </Button>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <Button onClick={handleSubmit} disabled={!studentScript || !memo || isLoading} className="w-full" size="lg">
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              "Start Marking"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
