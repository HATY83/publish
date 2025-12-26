<%@ page language="C#" autoeventwireup="true" inherits="app_print_DocumentAccounting_DocumentAccounting, accounting" %>

<%@ Register Assembly="Stimulsoft.Report.WebDesign" Namespace="Stimulsoft.Report.Web" TagPrefix="cc2" %>
<%@ Register assembly="Stimulsoft.Report.Web" namespace="Stimulsoft.Report.Web" tagprefix="cc1" %>
<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <title></title>
</head>
<body>
    <cc1:StiWebViewer ID="StiWebViewer1" runat="server" />
    <cc2:stiwebdesigner ID="StiWebDesigner1" runat="server" OnSaveReport="StiWebDesigner1_SaveReport"></cc2:stiwebdesigner>
</body>
</html>
