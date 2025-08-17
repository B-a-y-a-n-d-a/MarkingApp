import pandas as pd
import os
import pdfplumber
from datetime import datetime

def pdf_to_excel(pdf_path, excel_path=None):
    if not os.path.exists(pdf_path):
        raise FileNotFoundError(f"Input PDF file '{pdf_path}' not found.")

    if excel_path is None:
        excel_filename = f"output_{datetime.now().strftime('%Y%m%d_%H%M%S')}.xlsx"
        excel_path = os.path.join(os.path.dirname(pdf_path), excel_filename)

    try:
        with pdfplumber.open(pdf_path) as pdf:
            all_tables = []
            for i, page in enumerate(pdf.pages, start=1):
                tables = page.extract_tables()
                for table in tables:
                    if table:  # Only process non-empty tables
                        # Use first row as headers if table has at least 2 rows
                        if len(table) > 1:
                            headers = table[0]
                            data = table[1:]
                        else:
                            headers = [f"Column_{j+1}" for j in range(len(table[0]))]
                            data = table
                        all_tables.append((f"Page_{i}", headers, data))
            
            if not all_tables:
                raise ValueError("No tables found in the PDF document.")
                
            with pd.ExcelWriter(excel_path) as writer:
                for idx, (page_name, headers, data) in enumerate(all_tables, 1):
                    df = pd.DataFrame(data, columns=headers)
                    
                    # Clean column names by stripping whitespace
                    df.columns = df.columns.str.strip()
                    
                    # Save to Excel sheet
                    sheet_name = f"Table_{idx}"
                    df.to_excel(writer, sheet_name=sheet_name, index=False)
        
        return excel_path
    except Exception as e:
        # Cleanup partial file on error
        if os.path.exists(excel_path):
            os.remove(excel_path)
        raise RuntimeError(f"PDF conversion error: {str(e)}")