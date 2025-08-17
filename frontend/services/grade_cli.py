#!/usr/bin/env python3
import sys
import os
import logging
from pathlib import Path
from grading_service import grade_student
from pdftoexcel import pdf_to_excel

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

def convert_if_needed(file_path: str) -> str:
    """Convert PDF to Excel if needed"""
    path = Path(file_path)
    if path.suffix.lower() == '.pdf':
        excel_path = path.with_suffix('.xlsx')
        logger.info(f"Converting {path} to Excel")
        pdf_to_excel(str(path), str(excel_path))
        return str(excel_path)
    return file_path

def main():
    if len(sys.argv) != 4:
        logger.error("Usage: python grade_cli.py <student_file> <memo_file> <output_file>")
        sys.exit(1)

    try:
        student_file = convert_if_needed(sys.argv[1])
        memo_file = convert_if_needed(sys.argv[2])
        output_file = sys.argv[3]

        logger.info(f"Starting grading:\nStudent: {student_file}\nMemo: {memo_file}")
        grade_student(student_file, memo_file, output_file)
        logger.info(f"Results saved to {output_file}")

    except Exception as e:
        logger.exception("Grading failed")
        sys.exit(1)

if __name__ == "__main__":
    main()