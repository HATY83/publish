<%@ WebHandler Language="C#" Class="SendSMSAuto" %>

using System;
using System.Web;
using System.Data;

public class SendSMSAuto : IHttpHandler
{

    public void ProcessRequest(HttpContext context)
    {
        if (DbProxy.Instance.GetConfig("AutoSms") == "1")
        {
            string query = string.Format(@"SELECT * FROM Items WHERE (Status=1 OR Status=3) AND (SentDate<='{0}' OR SentDate IS NULL OR SentDate='')",
                        DateTime.Now);
            DataTable smslist = DbProxy.Instance.FillData(query, "smslist");
            if (smslist != null)
            {
                for (int i = 0; i < smslist.Rows.Count; i++)
                {
                    var res = SmsHelper.SendByIpPanel(smslist.Rows[i]["CellNo"].ToString(),
                        smslist.Rows[i]["Message"].ToString());
                    if (res)
                    {
                        query = string.Format("UPDATE Items SET Status=2, SentDate={1} WHERE ID={0}", smslist.Rows[i]["ID"], Helper.QoutedDateTime(DateTime.Now));
                        DbProxy.Instance.FillScalar(query);
                    }
                    else
                    {
                        query = string.Format("UPDATE Items SET Status=3 WHERE ID={0}", smslist.Rows[i]["ID"]);
                        DbProxy.Instance.FillScalar(query);
                    }
                    //SmsHelper.SendSMSIR(smslist.Rows[i]["CellNo"].ToString(), smslist.Rows[i]["Message"].ToString());
                }
            }
        }

    }

    public bool IsReusable
    {
        get
        {
            return false;
        }
    }

}