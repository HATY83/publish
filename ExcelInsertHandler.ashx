<%@ WebHandler Language="C#" Class="ExcelInsertHandler" %>

using System;
using System.Web;
using System.Web.Script.Serialization;
using System.Data.SqlClient;
using System.Configuration;
using System.Collections.Generic;

public class ExcelInsertHandler : IHttpHandler, System.Web.SessionState.IRequiresSessionState
{
    public void ProcessRequest(HttpContext context)
    {
        context.Response.ContentType = "application/json; charset=utf-8";
        var js = new JavaScriptSerializer();

        try
        {
            context.Request.InputStream.Position = 0;
            string json = new System.IO.StreamReader(context.Request.InputStream).ReadToEnd();
            var data = js.Deserialize<InsertRequest>(json);

            if (data == null || data.rows == null || data.columns == null)
            {
                context.Response.Write(js.Serialize(new { success = false, error = LangProvider.Instance["Entrance"] + " " + LangProvider.Instance["Invalid"] }));
                return;
            }

            // Map columns as before
            int invoiceDateIdx = FindColumnIndex(data.columns, "InvoiceDate");
            int invoiceTypeIdx = FindColumnIndex(data.columns, "InvoiceType");
            int settlementTypeIdx = FindColumnIndex(data.columns, "SettlementType");
            int serviceCodeIdx = FindColumnIndex(data.columns, "ServiceCode");
            int numOrValueIdx = FindColumnIndex(data.columns, "NumOrValue");
            int unitWorthIdx = FindColumnIndex(data.columns, "UnitWorth");
            int buyerCodeIdx = FindColumnIndex(data.columns, "BuyerCode");
            int invoiceNoIdx = FindColumnIndex(data.columns, "InvoiceNo");
            int buyerNationalCodeIdx = FindColumnIndex(data.columns, "BuyerNationalCode");
            int buyerNameIdx = FindColumnIndex(data.columns, "BuyerName");
            int hireIdx = FindColumnIndex(data.columns, "Hire");
            int workPermitIdx = FindColumnIndex(data.columns, "WorkPermit");
            int sellerProfitIdx = FindColumnIndex(data.columns, "SellerProfit");
            int discountIdx = FindColumnIndex(data.columns, "Discount");

            if (invoiceDateIdx == -1 || invoiceTypeIdx == -1 || settlementTypeIdx == -1 || serviceCodeIdx == -1 || numOrValueIdx == -1 || unitWorthIdx == -1)
            {
                context.Response.Write(js.Serialize(new { success = false, error = LangProvider.Instance["NeededColumnsNotExist"] }));
                return;
            }

            var res = js.Serialize(new { success = true });
            string connStr = SiteSettings.ConnectionString;

            using (SqlConnection con = new SqlConnection(connStr))
            {
                con.Open();
                using (SqlTransaction tran = con.BeginTransaction())
                {
                    try
                    {
                        string currentInvoiceNo = "no";
                        int storedraftId = -1;
                        string query = "";
                        foreach (var row in data.rows)
                        {
                            string invoiceDate = row[invoiceDateIdx].ToString().Trim() ?? "";
                            string invoiceType = row[invoiceTypeIdx].ToString().Trim() ?? "";
                            string settlementType = row[settlementTypeIdx].ToString().Trim() ?? "";
                            string serviceCode = row[serviceCodeIdx].ToString().Trim() ?? "";
                            string numOrValue = row[numOrValueIdx].ToString().Trim() ?? "";
                            string unitWorth = row[unitWorthIdx].ToString().Trim() ?? "";
                            string buyerCode = row[buyerCodeIdx].ToString().Trim() ?? "";
                            string invoiceNo = row[invoiceNoIdx].ToString().Trim() ?? "";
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
                            if (currentInvoiceNo != invoiceNo)
                            {
                                currentInvoiceNo = invoiceNo;
                                if (string.IsNullOrEmpty(buyerCode) && (!string.IsNullOrEmpty(buyerName) && !string.IsNullOrEmpty(buyerNationalCode)))
                                {
                                    query = string.Format(@"INSERT INTO Personnel(Name, SurName, NatinoalCode, PersonType, PersonnelGroupID, Code, Enabled, Type, CloudAccountID)
                                         VALUES('{0}', '', '{1}', 1, (SELECT TOP 1 ID FROM PersonnelGroup), dbo.NeuPersonnelCode(NULL, __CloudAccountID__), 1, 101, __CloudAccountID__)
                                         SELECT TOP 1 Code FROM Personnel WHERE ID = (SELECT SCOPE_IDENTITY());"
                                             , buyerName
                                             , buyerNationalCode);
                                    query = SiteSettings.ReplaceOptions(query);
                                    using (SqlCommand cmd = con.CreateCommand())
                                    {
                                        cmd.Transaction = tran;
                                        cmd.CommandText = query;
                                        object result = cmd.ExecuteScalar();
                                        buyerCode = Convert.ToString(result);
                                    }
                                }
                                query = string.Format(@"
                                        IF({4} > 0)
                                        BEGIN
                                           DECLARE @TotalPrice NUMERIC(18, 4), @TotalWage NUMERIC(18, 4), @TotalWorkPermit NUMERIC(18, 4)
                                           , @TotalWorkSellerProfit NUMERIC(18, 4), @TotalDiscount NUMERIC(18, 4)

                                          SELECT @TotalPrice = SUM(ISNULL(DeliveredAmount, 0) * ISNULL(Price, 0))
										  , @TotalWage = ROUND(SUM((ISNULL(DeliveredAmount, 0) * ISNULL(Price, 0)) * (ISNULL(WagePercent, 0)/100)), 0)
										  , @TotalWorkPermit = SUM(ISNULL(WorkPermit, 0))
										  , @TotalWorkSellerProfit = ROUND(SUM(((ISNULL(DeliveredAmount, 0) * ISNULL(Price, 0)) 
										  + ((ISNULL(DeliveredAmount, 0) * ISNULL(Price, 0)) * (ISNULL(WagePercent, 0)/100)))
										  * (ISNULL(SellerProfitPercent, 0)/100)), 0)
										  , @TotalDiscount = ROUND(SUM(CASE WHEN ISNULL(Discount, 0) < 0 THEN ((ISNULL(DeliveredAmount, 0) * ISNULL(Price, 0)) * -1 * (ISNULL(Discount, 0)/100))
										    ELSE ISNULL(Discount, 0) END) , 0)
										  FROM StoreDraftItems
										  WHERE StoreDraftID = {4};

										  UPDATE StoreDraft SET TotalPrice=@TotalPrice, TotalWage=@TotalWage, TotalWorkPermit=@TotalWorkPermit, TotalSellerProfit=@TotalWorkSellerProfit
										  , TotalDiscount = ISNULL(@TotalDiscount, 0) + ISNULL(FactorTotalDiscount, 0)
										  WHERE  ID = {4};                                          
                                        END
                                        DECLARE @FinanceYearID INT, @ShopStoreDraftDefaultPayMethod NVARCHAR(10), @DesiredEntryTaskID INT;
                                        SELECT TOP 1 @DesiredEntryTaskID = Task.ID FROM Task
			                            LEFT OUTER JOIN Workflow ON Workflow.ID = Task.WorkflowID
			                            WHERE Task.State IN (0, 3) AND Workflow.Type = 6 AND ISNULL(Workflow.Active, 0) = 1                                        
			                            ORDER BY Task.ID

                                     SELECT @FinanceYearID = ID FROM FinanceYear WHERE ISNULL(Status, 0) = 2;
                                     SELECT @ShopStoreDraftDefaultPayMethod = dbo.GetSetting2('ShopStoreDraftDefaultPayMethod', NULL);                         
                                     IF @ShopStoreDraftDefaultPayMethod IS NULL
                                             SET @ShopStoreDraftDefaultPayMethod = '0';
                                     INSERT INTO StoreDraft ([Date], Comments, FinanceYearID, NOSerial, FactorDate, StoreDraftType
				                    , BuyerID, PayMethod, OweTreePath, DueTreePath, StoreID, DesiredEntryTaskID, UserID, CloudAccountID)
                                     VALUES(dbo.ShamsiToMiladi('{0}'), NULL, @FinanceYearID, dbo.[NeuStoreDraftNo]('{1}', @FinanceYearID, NULL, NULL, 0, __CloudAccountID__)
                                    , dbo.ShamsiToMiladi('{0}'), 0
                                    , (SELECT Top 1 ID FROM Personnel WHERE Code = '{2}' AND __CloudAccountCondition__), @ShopStoreDraftDefaultPayMethod, NULL, dbo.GetSetting2('SaleTreePath', NULL)
                                    , (SELECT TOP 1 ID FROM [dbo].[GetDefaultStore]({3}, @DesiredEntryTaskID)), @DesiredEntryTaskID, {3}, __CloudAccountID__)
                                    SELECT SCOPE_IDENTITY();"
                                         , invoiceDate
                                         , invoiceNo
                                         , buyerCode
                                         , SiteSettings.UserID
                                         , storedraftId);                                    
                                
                                query = SiteSettings.ReplaceOptions(query);
                                using (SqlCommand cmd = con.CreateCommand())
                                {
                                    cmd.Transaction = tran;
                                    cmd.CommandText = query;
                                    object result = cmd.ExecuteScalar();
                                    storedraftId = Convert.ToInt32(result);
                                }
                            }

                            if (storedraftId > 0)
                            {
                                int storedraftItemId = -1;
                                query = string.Format(@"EXEC [dbo].[InsertItemToGoldStoredraft] {0}, '{1}', {2}, {3}, {4}, {5}, {6}, {7}"
                                         , storedraftId
                                         , serviceCode
                                         , numOrValue
                                         , unitWorth
                                         , discount
                                         , hire
                                         , workPermit
                                         , sellerProfit);
                                using (SqlCommand cmd = con.CreateCommand())
                                {
                                    cmd.Transaction = tran;
                                    cmd.CommandText = query;
                                    object result = cmd.ExecuteScalar();
                                    storedraftItemId = Convert.ToInt32(result);
                                }
                                if (storedraftItemId < 1)
                                {
                                    tran.Rollback();
                                    res = js.Serialize(new
                                    {
                                        success = false
                                        ,
                                        error = LangProvider.Instance["Failed"] + ": "
                                        + LangProvider.Instance["Book"] + " " + LangProvider.Instance["No"] + " " + invoiceNo + "__"
                                        + LangProvider.Instance["Date"] + " : " + invoiceDate + "__"
                                        + LangProvider.Instance["ServiceCode"] + " : " + serviceCode
                                    });
                                    break;

                                }
                            }
                            else
                            {
                                tran.Rollback();
                                res = js.Serialize(new
                                {
                                    success = false
                                    ,
                                    error = LangProvider.Instance["Failed"] + ": " + LangProvider.Instance["Book"] + " " + LangProvider.Instance["No"]
                                    + " " + invoiceNo
                                    + LangProvider.Instance["Date"] + " " + invoiceDate
                                });
                                break;
                            }
                        }
                        if (storedraftId > 0)
                        {
                            query = string.Format(@"
                                           DECLARE @TotalPrice NUMERIC(18, 4), @TotalWage NUMERIC(18, 4), @TotalWorkPermit NUMERIC(18, 4)
                                           , @TotalWorkSellerProfit NUMERIC(18, 4), @TotalDiscount NUMERIC(18, 4)

                                          SELECT @TotalPrice = SUM(ISNULL(DeliveredAmount, 0) * ISNULL(Price, 0))
										  , @TotalWage = ROUND(SUM((ISNULL(DeliveredAmount, 0) * ISNULL(Price, 0)) * (ISNULL(WagePercent, 0)/100)), 0)
										  , @TotalWorkPermit = SUM(ISNULL(WorkPermit, 0))
										  , @TotalWorkSellerProfit = ROUND(SUM(((ISNULL(DeliveredAmount, 0) * ISNULL(Price, 0)) 
										  + ((ISNULL(DeliveredAmount, 0) * ISNULL(Price, 0)) * (ISNULL(WagePercent, 0)/100)))
										  * (ISNULL(SellerProfitPercent, 0)/100)), 0)
										  , @TotalDiscount = ROUND(SUM(CASE WHEN ISNULL(Discount, 0) < 0 THEN ((ISNULL(DeliveredAmount, 0) * ISNULL(Price, 0)) * -1 * (ISNULL(Discount, 0)/100))
										    ELSE ISNULL(Discount, 0) END) , 0)
										  FROM StoreDraftItems
										  WHERE StoreDraftID = {0};

										  UPDATE StoreDraft SET TotalPrice=@TotalPrice, TotalWage=@TotalWage, TotalWorkPermit=@TotalWorkPermit, TotalSellerProfit=@TotalWorkSellerProfit
										  , TotalDiscount = ISNULL(@TotalDiscount, 0) + ISNULL(FactorTotalDiscount, 0)
										  WHERE  ID = {0};"
                                        , storedraftId);
                            using (SqlCommand cmd = con.CreateCommand())
                            {
                                cmd.Transaction = tran;
                                cmd.CommandText = query;
                                cmd.ExecuteNonQuery();
                            }
                        }
                        if (tran != null && tran.Connection != null)
                            tran.Commit();
                    }
                    catch (Exception ex2)
                    {
                        tran.Rollback();
                        throw;
                    }
                }
            }

            context.Response.Write(res);
        }
        catch (Exception ex)
        {
            context.Response.Write(js.Serialize(new { success = false, error = ex.Message }));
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

public class InsertRequest
{
    public string fileId { get; set; }
    public string[] columns { get; set; }
    public object[][] rows { get; set; }
}
