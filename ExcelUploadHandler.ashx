<%@ WebHandler Language="C#" Class="ExcelUploadHandler" %>

using System;
using System.Collections.Generic;
using System.Web;
using System.Web.Script.Serialization;
using System.IO;
using Aspose.Cells;
using System.Linq;
using System.Web.SessionState;

public class ExcelUploadHandler : IHttpHandler, IRequiresSessionState
{
    public void ProcessRequest(HttpContext context)
    {
        context.Response.ContentType = "application/json; charset=utf-8";
        var js = new JavaScriptSerializer();

        try
        {
            if (context.Request.Files.Count == 0)
            {
                context.Response.Write(js.Serialize(new { success = false, error = LangProvider.Instance["File"] + " " + LangProvider.Instance["NotSend"] }));
            return;
        }

            var file = context.Request.Files[0];
        if (file == null || file.ContentLength == 0)
        {
            context.Response.Write(js.Serialize(new { success = false, error = LangProvider.Instance["File"] + " " + LangProvider.Instance["Invalid"] }));
            return;
        }

        // Save uploaded file in App_Data with a GUID filename
        string appData = context.Server.MapPath("~/App_Data/UserUpload");
        if (!Directory.Exists(appData)) Directory.CreateDirectory(appData);
        string guid = Guid.NewGuid().ToString("N");
        string saveName = Path.Combine(appData, "uploaded_" + guid + Path.GetExtension(file.FileName));
        file.SaveAs(saveName);

        // Read with Aspose.Cells
        Workbook wb = new Workbook(saveName);
        Worksheet ws = wb.Worksheets[0];
        Cells cells = ws.Cells;

        // Determine used range
        int firstRow = cells.MinRow;
        int firstCol = cells.MinColumn;
        int lastRow = cells.MaxDataRow;
        int lastCol = cells.MaxDataColumn;

        if (lastRow < firstRow || lastCol < firstCol)
        {
            context.Response.Write(js.Serialize(new { success = false, error = LangProvider.Instance["File"] + " " + LangProvider.Instance["Empty"]+ " " + LangProvider.Instance["Is"] }));
            return;
        }

        // Read header
        List<string> columns = new List<string>();
        for (int c = firstCol; c <= lastCol; c++)
        {
            var headerCell = cells[firstRow, c];
            columns.Add(headerCell.StringValue ?? String.Format("Column{0}", c));
        }

        // Read rows (starting row after header)
        var rows = new List<List<object>>();
        for (int r = firstRow + 1; r <= lastRow; r++)
        {
            var rowVals = new List<object>();
            for (int c = firstCol; c <= lastCol; c++)
            {
                Cell cell = cells[r, c];
                object val = null;

                if (cell != null)
                {
                    if (cell.Type == CellValueType.IsNumeric)
                    {
                        // Keep numeric as string or numeric; to keep simple, use formatted value
                        val = cell.StringValue;
                    }
                    else if (cell.Type == CellValueType.IsDateTime)
                    {
                        val = cell.StringValue;
                    }
                    else
                    {
                        val = cell.StringValue;
                    }
                }

                rowVals.Add(val ?? "");
            }

            rows.Add(rowVals);
        }

        // Return fileId so later requests can reference (we'll save mapping in Session)
        // Save mapping in Session: fileId => physical file path (optional)
        string fileId = guid;
        context.Session["uploaded_" + fileId] = saveName;

        var result = new
        {
            success = true,
            fileId = fileId,
            columns = columns,
            rows = rows
        };

        context.Response.Write(js.Serialize(result));
    }
        catch (Exception ex)
        {
            var js2 = new JavaScriptSerializer();
    context.Response.Write(js2.Serialize(new { success = false, error = LangProvider.Instance["Error"] + ": " + ex.Message }));
        }
    }

    public bool IsReusable { get { return false; } }
}
