<%@ WebHandler Language="C#" Class="Captcha" %>

using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Web;
using System.Web.SessionState;

public class Captcha : IHttpHandler, IRequiresSessionState
{
    public void ProcessRequest(HttpContext context)
    {
        string type = context.Request.QueryString["type"];
        if (string.IsNullOrEmpty(type))
            type = "default";

        Random rnd = new Random();
        string code = rnd.Next(1000, 9999).ToString();

        if (type == "mobile")
            context.Session["CaptchaMobile"] = code;
        else if (type == "verify")
            context.Session["CaptchaVerify"] = code;

        Bitmap bmp = new Bitmap(120, 40);
        Graphics g = Graphics.FromImage(bmp);

        g.Clear(Color.White);
        g.DrawString(code, new Font("Tahoma", 18, FontStyle.Bold),
                     Brushes.Black, 15, 5);

        context.Response.ContentType = "image/png";
        bmp.Save(context.Response.OutputStream, ImageFormat.Png);

        g.Dispose();
        bmp.Dispose();
    }

    public bool IsReusable
    {
        get { return false; }
    }
}
