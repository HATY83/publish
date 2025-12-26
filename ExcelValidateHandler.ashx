<%@ WebHandler Language="C#" Class="ExcelValidateHandler" %>

using System;
using System.Web;
using System.Web.Script.Serialization;
using System.Collections.Generic;
using System.Text.RegularExpressions;

public class ExcelValidateHandler : IHttpHandler, System.Web.SessionState.IRequiresSessionState
{
    public void ProcessRequest(HttpContext context)
    {
        context.Response.ContentType = "application/json; charset=utf-8";
        var js = new JavaScriptSerializer();

        try
        {
            // Read JSON body
            context.Request.InputStream.Position = 0;
            string json = new System.IO.StreamReader(context.Request.InputStream).ReadToEnd();
            var data = js.Deserialize<ValidateRequest>(json);

            if (data == null || data.rows == null || data.columns == null)
            {
                context.Response.Write(js.Serialize(new { errors = new string[] { LangProvider.Instance["Entrance"] + " " + LangProvider.Instance["Invalid"] } }));
                return;
            }

            List<string> errors = new List<string>();
            List<int> errorRows = new List<int>();

            // Example validation rules:
            // - Column names expected: InvoiceDate, InvoiceType, SettlementType, ServiceCode, NumOrValue, UnitWorth (case-insensitive)
            // If header names differ, we try to match by known names.
            int invoiceDateIdx = FindColumnIndex(data.columns, "InvoiceDate");
            int invoiceTypeIdx = FindColumnIndex(data.columns, "InvoiceType");
            int settlementTypeIdx = FindColumnIndex(data.columns, "SettlementType");
            int serviceCodeIdx = FindColumnIndex(data.columns, "ServiceCode");
            int numOrValueIdx = FindColumnIndex(data.columns, "NumOrValue");
            int unitWorthIdx = FindColumnIndex(data.columns, "UnitWorth");
            int buyerCodeIdx = FindColumnIndex(data.columns, "BuyerCode");
            int buyerNationalCodeIdx = FindColumnIndex(data.columns, "BuyerNationalCode");
            int buyerNameIdx = FindColumnIndex(data.columns, "BuyerName");

            int hireIdx = FindColumnIndex(data.columns, "Hire");
            int workPermitIdx = FindColumnIndex(data.columns, "WorkPermit");
            int sellerProfitIdx = FindColumnIndex(data.columns, "SellerProfit");
            int discountIdx = FindColumnIndex(data.columns, "Discount");

            if (invoiceDateIdx == -1 || invoiceTypeIdx == -1 || settlementTypeIdx == -1 || serviceCodeIdx == -1 || numOrValueIdx == -1 || unitWorthIdx == -1 )
            {
                errors.Add( LangProvider.Instance["NeededColumnsNotExist"] + " (InvoiceDate, InvoiceType, SettlementType, ServiceCode, NumOrValue, UnitWorth)");
                context.Response.Write(js.Serialize(new { errors = errors.ToArray(), errorRows = new int[0] }));
                return;
            }

            for (int r = 0; r < data.rows.Length; r++)
            {
                var row = data.rows[r];
                var rowErrors = new List<string>();

                string invoiceDate = row[invoiceDateIdx].ToString().Trim() ?? "";
                string invoiceType = row[invoiceTypeIdx].ToString().Trim() ?? "";
                string settlementType = row[settlementTypeIdx].ToString().Trim() ?? "";
                string serviceCode = row[serviceCodeIdx].ToString().Trim() ?? "";
                string numOrValue = row[numOrValueIdx].ToString().Trim() ?? "";
                string unitWorth = row[unitWorthIdx].ToString().Trim() ?? "";
                string buyerCode = row[buyerCodeIdx].ToString().Trim() ?? "";
                string buyerNationalCode = row[buyerNationalCodeIdx].ToString().Trim() ?? "";
                string buyerName = row[buyerNameIdx].ToString().Trim() ?? "";

                string hire = row[hireIdx].ToString().Trim() ?? "0";
                hire = hire == "" ? "0" : hire;
                string workPermit = row[workPermitIdx].ToString().Trim() ?? "0";
                workPermit = workPermit == "" ? "0" : workPermit;
                string sellerProfit = row[sellerProfitIdx].ToString().Trim() ?? "0";
                sellerProfit = sellerProfit == "" ? "0" : sellerProfit;
                string discount = row[discountIdx].ToString().Trim() ?? "0";
                discount = discount == "" ? "0" : discount;

                int rowIndex = r + 1;

                if (!Helper.IsValidPersianDate(invoiceDate))
                    rowErrors.Add(LangProvider.Instance["Row"] +" " + rowIndex +" : " + LangProvider.Instance["InvoiceDate"] + " " + LangProvider.Instance["IsNotvalid"]);

                if (!Helper.isValidInt(invoiceType, 1, 2))
                    rowErrors.Add(LangProvider.Instance["Row"] +" " + rowIndex +" : " + LangProvider.Instance["InvoiceType"] + " " + LangProvider.Instance["IsNotvalid"]);


                if (!Helper.isValidInt(settlementType, 0, 9))
                    rowErrors.Add(LangProvider.Instance["Row"] +" " + rowIndex +" : " + LangProvider.Instance["SettlementType"] + " " + LangProvider.Instance["IsNotvalid"]);

                if (!Helper.isValidDouble(numOrValue))
                    rowErrors.Add(LangProvider.Instance["Row"] +" " + rowIndex +" : " + LangProvider.Instance["NumOrValue"] + " " + LangProvider.Instance["IsNotvalid"]);

                if (!Helper.isValidDouble(unitWorth))
                    rowErrors.Add(LangProvider.Instance["Row"] +" " + rowIndex +" : " + LangProvider.Instance["UnitWorth"] + " " + LangProvider.Instance["IsNotvalid"]);

                if (string.IsNullOrEmpty(serviceCode))
                    rowErrors.Add(LangProvider.Instance["Row"] +" " + rowIndex +" : " + LangProvider.Instance["ServiceCode"] + " " + LangProvider.Instance["IsNotvalid"]);

                if (Helper.GetInt(invoiceType, 0) == 1 && (!string.IsNullOrEmpty(buyerCode) || (!string.IsNullOrEmpty(buyerName) && !string.IsNullOrEmpty(buyerNationalCode))))
                    rowErrors.Add(LangProvider.Instance["Row"] +" " + rowIndex +" : " + LangProvider.Instance["InvoiceType"] + " " + LangProvider.Instance["FirstType"] + " " + LangProvider.Instance["Buyer"] + " "
                        + LangProvider.Instance["Mandatory"]);

                if (!Helper.isValidInt(hire, 0, 99))
                    rowErrors.Add(LangProvider.Instance["Row"] +" " + rowIndex +" : " + LangProvider.Instance["Hire"] + " " + LangProvider.Instance["IsNotvalid"]);

                if (!Helper.isValidInt(sellerProfit, 0, 99))
                    rowErrors.Add(LangProvider.Instance["Row"] +" " + rowIndex +" : " + LangProvider.Instance["SellerProfit"] + " " + LangProvider.Instance["IsNotvalid"]);

                if (!Helper.isValidDouble(workPermit))
                    rowErrors.Add(LangProvider.Instance["Row"] +" " + rowIndex +" : " + LangProvider.Instance["WorkPermit"] + " " + LangProvider.Instance["IsNotvalid"]);

                if (!Helper.isValidDouble(discount))
                    rowErrors.Add(LangProvider.Instance["Row"] +" " + rowIndex +" : " + LangProvider.Instance["Discount"] + " " + LangProvider.Instance["IsNotvalid"]);

                if (rowErrors.Count > 0)
                {
                    errors.AddRange(rowErrors);
                    errorRows.Add(r);
                }
            }

            context.Response.Write(js.Serialize(new { errors = errors.ToArray(), errorRows = errorRows.ToArray() }));
        }
        catch (Exception ex)
        {
            context.Response.Write(js.Serialize(new { errors = new string[] { LangProvider.Instance["ErrorInValidation"] + ex.Message } }));
        }
    }

    private int FindColumnIndex(string[] cols, params string[] candidates)
    {
        for (int i = 0; i < cols.Length; i++)
        {
            var name = (cols[i] ?? "").Trim().ToLower();
            foreach (var c in candidates)
                if (!string.IsNullOrEmpty(c) && name == c.Trim().ToLower())
                    return i;
        }

        // try contains
        for (int i = 0; i < cols.Length; i++)
        {
            var name = (cols[i] ?? "").Trim().ToLower();
            foreach (var c in candidates)
                if (!string.IsNullOrEmpty(c) && name.Contains(c.Trim().ToLower()))
                    return i;
        }

        return -1;
    }

    public bool IsReusable { get { return false; } }
}

public class ValidateRequest
{
    public string fileId { get; set; }
    public string[] columns { get; set; }
    public object[][] rows { get; set; }
}
