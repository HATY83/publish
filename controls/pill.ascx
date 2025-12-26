<%@ control language="C#" autoeventwireup="true" inherits="controls_pill, accounting" %>

<div class="col-xs-12 col-md-4 col-lg-4 pill-container <%= ViewControllerClass %>">
    <a href="<%= ResolveClientUrl("~/") + Href %>" access="<%= Access %>" level="<%= Level %>" title="<%= Text %>">
        <div class="pill">
            <% if (HasIcon) { %>
                <div class="icon">
                    <img src="<%= ResolveClientUrl("~/")%>img/dummy.png" class="sprites <%= IconClass %>"/>
                </div>
            <% } %>
			<div class="text">
				<asp:Label ID="Label10" runat="server" Text=""></asp:Label>
			</div>
        </div>
    </a>
</div>