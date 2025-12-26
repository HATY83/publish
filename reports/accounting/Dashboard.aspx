<%@ page language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="Dashboard, accounting" %>

<%@ Register Assembly="DevExpress.Dashboard.v24.1.Web.WebForms, Version=24.1.3.0, Culture=neutral, PublicKeyToken=b88d1754d700e49a" Namespace="DevExpress.DashboardWeb" TagPrefix="dx" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="server">
    <script type="text/javascript">
        $(".sidebar").toggleClass("collapsed");
        function onBeforeRender(sender) {
            var control = sender.GetDashboardControl();
            control.registerExtension(new DevExpress.Dashboard.DashboardPanelExtension(control, { dashboardThumbnail: "./Content/DashboardThumbnail/{0}.png" }));
            //control.dashboard().title.text('Helloooooooooooooo');
        }

        function onItemWidgetCreatedUpdated(s, e) {
            //debugger;
            //if (e.ItemName == "gridDashboardItem1") {

            //    var widget = e.GetWidget();
            //    var columnn = {
            //        caption: 'test col', cellTemplate: function (container, options) {
            //            $("<div>")
            //                .append("test index " + options.rowIndex)
            //                .appendTo(container);
            //        }
            //    };
            //    widget.addColumn(columnn);
            //}

        }

        //function onDashboardTitleToolbarUpdated(s, e) {
        //    e.Options.actionItems.push({
        //        icon: 'gray-triangle',
        //        type: "menu",
        //        menu: {
        //            title: 'Custom Menu',
        //            type: 'list',
        //            items: ['First item', 'Second item', 'Third item'],
        //            selectionMode: 'single',
        //            itemClick: function (itemData) {
        //                DevExpress.ui.notify("You click on the " + itemData.toString(), "success");
        //            }
        //        }
        //    });

        //    let caption = e.Options.contentItems.filter(function (item) {
        //        return item.name === 'dashboard-title'
        //    });
        //    if (caption.length > 0) {
        //        caption[0].text = Lang.Supply;
        //    }

        //    e.Options.actionItems = e.Options.actionItems.filter(function (item) {
        //        return item.name === 'export-menu'
        //    });
        //}

    </script>
    <dx:ASPxDashboard ID="ASPxDashboard1" runat="server" CssClass="body-left" WorkingMode="ViewerOnly"
            UseDashboardConfigurator="True"
            EnableCustomSql="true">
         <ClientSideEvents BeforeRender="onBeforeRender" ItemWidgetCreated="onItemWidgetCreatedUpdated" ItemWidgetUpdated="onItemWidgetCreatedUpdated"/>
        <DataRequestOptions ItemDataLoadingMode="OnDemand" ItemDataRequestMode="Auto" />

    </dx:ASPxDashboard>
</asp:Content>