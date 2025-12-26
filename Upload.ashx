<%@ WebHandler Language="C#" Class="Upload" %>

using System;
using System.Data.Entity.Core.Common.CommandTrees;
using System.Data.SqlClient;
using System.Web;
using System.IO;
using System.Net;
using Newtonsoft.Json;

public class Upload : IHttpHandler
{
    public static SqlConnectionStringBuilder OnlineSqlB;
    public static int userId;
    public void ProcessRequest (HttpContext context)
    {

        if (OnlineSqlB == null || Helper.GetInt(context.Request.Params["userId"],-1)!=userId)
        {
            var  srcDB = new DbProxy();
            userId = Helper.GetInt(context.Request.Params["userId"],-1);
            if (Helper.GetInt(srcDB.GetConfig("CreateStoreDraftFormBasket", null, -1), -1) > 0)
            {
                OnlineSqlB = GetOnlineConnectionStringBuilder();
            }
        }
        context.Response.ContentType = "application/json";
        context.Response.Expires = -1;
        try
        {
            bool isContent = Helper.GetBool(context.Request["IsContent"], false);
            int serviceId = Helper.GetInt(context.Request.Params["serviceId"], Null.NullInteger);
            if (serviceId > 0)
            {
                // it is for Service
                String filename = HttpContext.Current.Request.Headers["X-File-Name"].Slugify();
                Stream inputStream = HttpContext.Current.Request.InputStream;
                string tempPath = "files/services/" + serviceId.ToString(); // System.Configuration.ConfigurationManager.AppSettings["FolderPath"];
                string savePath = context.Server.MapPath("~/" + tempPath);
                if (!Directory.Exists(savePath))
                {
                    Directory.CreateDirectory(savePath);
                }
                string actualFileName = DateTime.Now.ToString("yyyyMMddHHmmssffff") + "_" + filename;
                string actualFile = savePath + '\\' + actualFileName;
                string thumbnailFileName = "thumb_" + actualFileName;
                string thumbnail = savePath + '\\' + thumbnailFileName;
                FileStream fileStream = new FileStream(actualFile, FileMode.OpenOrCreate);
                inputStream.CopyTo(fileStream);
                fileStream.Close();

                if (!filename.EndsWith(".webp"))
                {
                    ImageUtilities.ScaleImage(actualFile, thumbnail, 250, 200);
                }

                var serviceImage = new ServiceImage();
                serviceImage.MainImage = tempPath + "/" + actualFileName;
                serviceImage.ThumbImage = tempPath + "/" + thumbnailFileName;
                serviceImage.Title = "";

                string query = "INSERT INTO ServiceImage (ServiceID, Title, MainImage, ThumbImage) Values({0}, '{1}', '{2}', '{3}'); Select SCOPE_IDENTITY();";
                query = String.Format(query, serviceId, "", serviceImage.MainImage, serviceImage.ThumbImage);
                object id = DbProxy.Instance.FillScalar(query);

                serviceImage.id = int.Parse(id.ToString());


                if (OnlineSqlB != null)
                {
                    FileStream mainImgStream = new FileStream(context.Server.MapPath("~/" + serviceImage.MainImage), FileMode.Open);
                    FileStream thumbImgStream = new FileStream(context.Server.MapPath("~/" + serviceImage.ThumbImage), FileMode.Open);
                    var uploadurl = CreateRemoteServerDirectory(tempPath);
                    string mainftpurl = String.Format("{0}/{1}", uploadurl, actualFileName);
                    UploadFileRemoteServer(mainftpurl, mainImgStream, (int)mainImgStream.Length);
                    string thumbftpurl = String.Format("{0}/{1}", uploadurl, thumbnailFileName);
                    UploadFileRemoteServer(thumbftpurl, thumbImgStream, (int)thumbImgStream.Length);
                }

                context.Response.Write("{success:true, model: " + JsonConvert.SerializeObject(serviceImage) + "}");
            }
            else if (isContent)
            {
                HttpPostedFile postedFile = context.Request.Files["Filedata"];

                string tempPath = "~/files";// System.Configuration.ConfigurationManager.AppSettings["FolderPath"];
                string savepath = context.Server.MapPath(tempPath);
                if (!Directory.Exists(savepath))
                    Directory.CreateDirectory(savepath);
                string folder = context.Request["folder"];
                if (!string.IsNullOrEmpty(folder))
                {
                    if (folder.StartsWith("/"))
                        folder = folder.Substring(folder.LastIndexOf('/') + 1);
                    savepath = Path.Combine(savepath, folder);
                    if (!Directory.Exists(savepath))
                        Directory.CreateDirectory(savepath);
                }
                string namePrefix = Helper.GetString( context.Request["namePrefix"], "");

                string filename = namePrefix + postedFile.FileName.Replace(" ","_");
                postedFile.SaveAs(savepath + @"\" + filename);

                if (OnlineSqlB != null)
                {
                    FileStream fileStream = new FileStream(context.Server.MapPath(tempPath + "/" + folder + "/" + filename), FileMode.Open);
                    var uploadurl = CreateRemoteServerDirectory("files/" + folder);
                    string fileftpurl = String.Format("{0}/{1}", uploadurl, filename);
                    UploadFileRemoteServer(fileftpurl, fileStream, (int)fileStream.Length);
                }

                context.Response.Write(tempPath + "/" + filename);
                context.Response.StatusCode = 200;
            }
            else
            {
                HttpPostedFile postedFile = context.Request.Files["Filedata"];

                string tempPath = "~/files";// System.Configuration.ConfigurationManager.AppSettings["FolderPath"];
                string savepath = context.Server.MapPath(tempPath);
                if (!Directory.Exists(savepath))
                    Directory.CreateDirectory(savepath);
                string folder = context.Request["folder"];
                if (!string.IsNullOrEmpty(folder))
                {
                    if (folder.StartsWith("/"))
                        folder = folder.Substring(folder.LastIndexOf('/') + 1);
                    savepath = Path.Combine(savepath, folder);
                    if (!Directory.Exists(savepath))
                        Directory.CreateDirectory(savepath);
                }
                string namePrefix = Helper.GetString( context.Request["namePrefix"], "");

                string filename = namePrefix + postedFile.FileName; //.Replace(" ","_"); kak hadi changes
                postedFile.SaveAs(savepath + @"\" + filename);
                context.Response.Write(tempPath + "/" + filename);
                context.Response.StatusCode = 200;
            }

        }
        catch (Exception ex)
        {
            context.Response.Write("Error: " + ex.Message);
        }
    }

    public bool IsReusable {
        get {
            return false;
        }
    }

    public static SqlConnectionStringBuilder GetOnlineConnectionStringBuilder()
    {
        DbProxy proxy=new DbProxy();
        var user = proxy.GetUser(userId);
        var onlineConStr = user.FTPServer;
        if (string.IsNullOrEmpty(onlineConStr))
        {
            onlineConStr = SiteSettings.OnlineFtpConnectionString;
            //System.Configuration.ConfigurationManager.ConnectionStrings["OnlineFtpConnectionString"]
            //    .ConnectionString;
        }
        if (string.IsNullOrEmpty(onlineConStr))
        {
            return null;
        }
        return new SqlConnectionStringBuilder(onlineConStr);
    }

    public static Uri CreateRemoteServerDirectory(string tempPath)
    {
        WebRequest ftpRequest = WebRequest.Create(OnlineSqlB.DataSource + "/httpdocs/" + tempPath);
        ftpRequest.Method = WebRequestMethods.Ftp.ListDirectory;
        ftpRequest.Credentials = new NetworkCredential(OnlineSqlB.UserID, OnlineSqlB.Password);
        try
        {
            using (ftpRequest.GetResponse())
            {
                return ftpRequest.RequestUri;
            }
        }
        catch (WebException)
        {
            ftpRequest = WebRequest.Create(OnlineSqlB.DataSource + "/httpdocs/" + tempPath);
            ftpRequest.Method = WebRequestMethods.Ftp.MakeDirectory;
            ftpRequest.Credentials = new NetworkCredential(OnlineSqlB.UserID, OnlineSqlB.Password);
            WebResponse response = ftpRequest.GetResponse();
            return response.ResponseUri;
        }

    }

    public static bool DirectoryExists(string path)
    {
        bool directoryExists;

        var request = (FtpWebRequest)WebRequest.Create(OnlineSqlB.DataSource + "/httpdocs/" + path);
        request.Method = WebRequestMethods.Ftp.ListDirectory;
        request.Credentials = new NetworkCredential(OnlineSqlB.UserID, OnlineSqlB.Password);

        try
        {
            using (request.GetResponse())
            {
                directoryExists = true;
            }
        }
        catch (WebException)
        {
            directoryExists = false;
        }

        return directoryExists;
    }

    public static void UploadFileRemoteServer(string ftpurl, Stream fileStream, int contentLength)
    {
        var username = OnlineSqlB.UserID;
        var password = OnlineSqlB.Password;
        Stream streamObj = fileStream;
        byte[] buffer = new byte[contentLength];
        streamObj.Read(buffer, 0, buffer.Length);
        streamObj.Close();
        streamObj = null;
        var requestObj = FtpWebRequest.Create(ftpurl) as FtpWebRequest;
        requestObj.Method = WebRequestMethods.Ftp.UploadFile;
        requestObj.Credentials = new NetworkCredential(username, password);
        Stream requestStream = requestObj.GetRequestStream();
        requestStream.Write(buffer, 0, buffer.Length);
        requestStream.Flush();
        requestStream.Close();
        requestObj = null;
    }

    public static void DeleteFileRemoteServer(string path)
    {
        FtpWebRequest request = (FtpWebRequest)WebRequest.Create(OnlineSqlB.DataSource + "/httpdocs/" + path);

        //If you need to use network credentials
        request.Credentials = new NetworkCredential(OnlineSqlB.UserID, OnlineSqlB.Password);
        //additionally, if you want to use the current user's network credentials, just use:
        //System.Net.CredentialCache.DefaultNetworkCredentials

        request.Method = WebRequestMethods.Ftp.DeleteFile;
        FtpWebResponse response = (FtpWebResponse)request.GetResponse();
        response.Close();
    }

    public static void DeleteDirectoryRemoteServer(string path)
    {
        // delete all file in directory first
        FtpWebRequest ftpRequest1 = (FtpWebRequest)WebRequest.Create(OnlineSqlB.DataSource + "/httpdocs/" + path);
        ftpRequest1.Credentials = new NetworkCredential(OnlineSqlB.UserID, OnlineSqlB.Password);
        ftpRequest1.Method = WebRequestMethods.Ftp.ListDirectory;
        FtpWebResponse response1 = (FtpWebResponse)ftpRequest1.GetResponse();
        StreamReader streamReader = new StreamReader(response1.GetResponseStream());
        string line = streamReader.ReadLine();
        while (!string.IsNullOrEmpty(line))
        {
            DeleteFileRemoteServer(path + line);
            line = streamReader.ReadLine();
        }
        streamReader.Close();
        response1.Close();

        // delete directory
        FtpWebRequest request = (FtpWebRequest)WebRequest.Create(OnlineSqlB.DataSource + "/httpdocs/" + path);
        request.Method = WebRequestMethods.Ftp.RemoveDirectory;
        request.Credentials = new NetworkCredential(OnlineSqlB.UserID, OnlineSqlB.Password);
        FtpWebResponse response = (FtpWebResponse)request.GetResponse();
        response.Close();
    }

    public static void RenameFileNameRemoteServer(string currentFilename, string newFilename)
    {
        FtpWebRequest reqFTP = null;
        Stream ftpStream = null;
        try
        {
            reqFTP = (FtpWebRequest)FtpWebRequest.Create(new Uri(OnlineSqlB.DataSource + currentFilename));
            reqFTP.Method = WebRequestMethods.Ftp.Rename;
            reqFTP.RenameTo = newFilename;
            reqFTP.UseBinary = true;
            reqFTP.Credentials = new NetworkCredential(OnlineSqlB.UserID, OnlineSqlB.Password);
            FtpWebResponse response = (FtpWebResponse)reqFTP.GetResponse();
            ftpStream = response.GetResponseStream();
            ftpStream.Close();
            response.Close();
        }
        catch (Exception ex)
        {
            if (ftpStream != null)
            {
                ftpStream.Close();

                ftpStream.Dispose();
            }
            throw new Exception(ex.Message.ToString());
        }
    }

}

class ServiceImage
{
    public string MainImage { get; set; }
    public string ThumbImage { get; set; }
    public string Title { get; set; }
    public int id { get; set; }
}