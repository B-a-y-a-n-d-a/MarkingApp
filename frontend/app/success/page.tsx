"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, Home, Download } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

// Updated interface to match actual data structure
export interface GradedResult {
  QuestionNumber: number;
  Answers_Student: string;
  Answers_Memo: string;
  Mark: number;
}

// Function to format marks as "X/Y" based on actual data
const formatMarkAllocation = (mark: number, total: number = 2) => {
  return `${mark}/${total}`;
}

const getMarkColor = (mark: number, total: number = 2) => {
  const percentage = (mark / total) * 100;

  if (percentage >= 80) return "text-green-600"
  if (percentage >= 60) return "text-yellow-600"
  if (percentage >= 40) return "text-orange-600"
  return "text-red-600"
}

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const dataParam = searchParams.get("data")
  
  // Parse the data from URL query parameter
  const results: GradedResult[] = dataParam ? JSON.parse(decodeURIComponent(dataParam)) : []
  
  // Filter out empty rows (like the last row in your example)
  const filteredResults = results.filter(result => 
    result.QuestionNumber && result.Answers_Student && result.Answers_Memo
  );
  
  // Calculate total marks
  const totalMarks = filteredResults.reduce(
    (sum, result) => sum + result.Mark,
    0
  );

  // Handle download functionality
  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(filteredResults, null, 2)], { type: "application/json" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "graded_results.json"
    document.body.appendChild(a)
    a.click()
    a.remove()
  }]p]

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto mb-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">Upload Successful!</CardTitle>
            <CardDescription>Your files have been uploaded successfully and are ready for marking.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 justify-center">
              <Link href="/upload">
                <Button variant="outline">
                  <Home className="w-4 h-4 mr-2" />
                  Back to Upload
                </Button>
              </Link>
              <Button onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download Results (JSON)
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Marking Results
              <span className="text-lg font-semibold">
                Total:{" "}
                <span className={getMarkColor(totalMarks, filteredResults.length * 2)}>
                  {totalMarks}/{filteredResults.length * 2}
                </span>
              </span>
            </CardTitle>
            <CardDescription>
              Comparison between student answers and memo answers with allocated marks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Question No.</TableHead>
                    <TableHead className="min-w-[200px]">Student Answer</TableHead>
                    <TableHead className="min-w-[200px]">Memo Answer</TableHead>
                    <TableHead className="text-right w-[120px]">Mark Allocation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredResults.map((result) => (
                    <TableRow key={result.QuestionNumber}>
                      <TableCell className="font-medium">{result.QuestionNumber}</TableCell>
                      <TableCell className="max-w-xs">
                        <div className="truncate" title={result.Answers_Student}>
                          {result.Answers_Student}
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <div className="truncate" title={result.Answers_Memo}>
                          {result.Answers_Memo}
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        <span className={getMarkColor(result.Mark)}>
                          {formatMarkAllocation(result.Mark)}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}