<%@ page language="C#" autoeventwireup="true" inherits="app_print_DrugStoreDraft, accounting" %>

<%@ Register Assembly="Stimulsoft.Report.WebDesign" Namespace="Stimulsoft.Report.Web" TagPrefix="cc2" %>
<%@ Register assembly="Stimulsoft.Report.Web" namespace="Stimulsoft.Report.Web" tagprefix="cc1" %>

<!DOCTYPE html>

<html>
<head runat="server">
    <title></title>
    <link rel="stylesheet" type="text/css" href="~/styles/bmitra.css" />
</head>
<body>
 <asp:Label runat="server" ID="lblMsg" Visible="False"></asp:Label>
        <cc1:StiWebViewer ID="StiWebViewer1" runat="server" />
    <cc2:stiwebdesigner ID="StiWebDesigner1" runat="server" OnSaveReport="StiWebDesigner1_SaveReport"></cc2:stiwebdesigner>
</body>
</html>
