<%@ page title="" language="C#" autoeventwireup="true" inherits="UserRegistration, accounting" %>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head runat="server">
    <meta charset="utf-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>ثبت نام کاربر</title>

    <!-- Bootstrap 3 -->
    <link href="<%= ResolveClientUrl("~/") %>styles/bootstrap.css" rel="stylesheet" type="text/css" />
    <script src="<%= ResolveClientUrl("~/") %>js/jquery-1.8.3.min.js" type="text/javascript"></script>
    <script src="<%= ResolveClientUrl("~/") %>js/bootstrap.min.js" type="text/javascript"></script>
    <script src="<%= ResolveClientUrl("~/") %>js/lang/fa.js" type="text/javascript"></script>
    <style>
        @font-face {
            font-family: "peyvand";
            src: url('./fonts/IRANSansWeb.eot');
            src: url('./fonts/IRANSansWeb.eot?#iefix') format('embedded-opentype'), url('./fonts/IRANSansWeb.woff') format('woff'), url('./fonts/IRANSansWeb.ttf') format('truetype');
        }

        body {
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            font-family: "peyvand", Tahoma, Arial, sans-serif;
            min-height: 100vh;
            direction: rtl;
        }

        .register-container {
            max-width: 600px;
            margin: 50px auto;
            padding: 0 15px;
        }

        .register-card {
            background: #fff;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
            overflow: hidden;
        }

        .register-header {
            background: linear-gradient(to left, #5e72e4, #825ee4);
            color: #fff;
            padding: 25px;
            text-align: center;
            font-size: 20px;
            font-weight: bold;
        }

        .register-body {
            padding: 40px;
        }

        .form-group label {
            font-weight: 600;
            color: #555;
            margin-bottom: 8px;
        }

        .form-control {
            height: 46px;
            border-radius: 8px;
            border: 1px solid #ddd;
            box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);
            font-size: 14px;
            transition: border-color 0.3s, box-shadow 0.3s;
        }

            .form-control:focus {
                border-color: #825ee4;
                box-shadow: 0 0 0 3px rgba(130, 94, 228, 0.2);
            }

        textarea.form-control {
            min-height: 100px;
            resize: vertical;
            border-radius: 8px;
        }

        .captcha-row {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .captcha-img {
            height: 46px;
            border: 1px solid #ddd;
            border-radius: 8px;
            background: #fff;
        }

        .captcha-refresh {
            width: 46px;
            height: 46px;
            padding: 0;
            border-radius: 8px;
            background: #f8f9fa;
            border: 1px solid #ddd;
            font-size: 18px;
        }

            .captcha-refresh:hover {
                background: #e9ecef;
            }

        .btn-block {
            font-size: 16px;
            font-weight: 600;
            border-radius: 8px;
            margin-top: 20px;
        }

        .btn-info {
            background: linear-gradient(to left, #11cdef, #1171ef);
            border: none;
        }

            .btn-info:hover {
                background: linear-gradient(to left, #0bb8d9, #0d5fd4);
            }

        .btn-success {
            background: linear-gradient(to left, #2dce89, #2dce66);
            border: none;
        }

            .btn-success:hover {
                background: linear-gradient(to left, #28c076, #28c05f);
            }

        .message-label {
            display: block;
            margin-top: 10px;
            text-align: center;
            font-weight: bold;
        }

        hr {
            border-top: 1px solid #eee;
            margin: 20px 0;
        }

        @media (max-width: 768px) {
            .register-body {
                padding: 20px;
            }

            .captcha-row {
                flex-direction: column;
            }

            .captcha-refresh {
                width: 100%;
                margin-top: 10px;
            }
        }

        .timer-text {
            font-size: 14px;
            color: #777;
            margin-top: 8px;
            text-align: center;
        }

        .btn-disabled-custom {
            opacity: 0.6;
            cursor: not-allowed;
        }
    </style>
</head>
<body>
    <form id="form1" runat="server">
        <asp:ScriptManager ID="ScriptManager1" runat="server" />
        <div class="container register-container">
            <div class="register-card">
                <div class="register-header">
                    <asp:Label runat="server">Lang.UserRegistration</asp:Label>
                </div>
                <div class="register-body">                    
                    <div style="text-align: center !important;">
                    <asp:Label ID="lblMessage" runat="server" CssClass="message-label" ForeColor="Red" />
                    <asp:HyperLink runat="server" ID="LoginPageLink" Visible="false" NavigateUrl="./default.aspx">Lang.Login Lang.To2 Lang.System</asp:HyperLink>
                    </div>
                    <!-- Username -->
                    <div class="form-group">
                        <label class="usernamelabel" for="<%= txtUsername.ClientID %>"></label>
                        <span class="text-danger">*</span>
                        <asp:TextBox ID="txtUsername" runat="server" CssClass="form-control usernamebox" placeholder="" />
                    </div>

                    <!-- Password -->
                    <div class="form-group">
                        <label class="passwordlabel" for="<%= txtPassword.ClientID %>"></label>
                        <span class="text-danger">*</span>
                        <asp:TextBox ID="txtPassword" runat="server" TextMode="Password" CssClass="form-control passwordbox" placeholder="" />
                    </div>

                    <!-- Repeat Password -->
                    <div class="form-group">
                        <label class="password2label" for="<%= txtRepeatPassword.ClientID %>"></label>
                        <span class="text-danger">*</span>
                        <asp:TextBox ID="txtRepeatPassword" runat="server" TextMode="Password" CssClass="form-control password2box" placeholder="" />
                    </div>

                    <!-- Company -->
                    <div class="form-group">
                        <label class="companylabel" for="<%= txtCompany.ClientID %>"></label>
                        <span class="text-danger">*</span>
                        <asp:TextBox ID="txtCompany" runat="server" CssClass="form-control companybox" placeholder="" />
                    </div>

                    <!-- Account Type -->
                    <div class="form-group">
                        <label class="accounttypelabel" for="<%= ddlAccountType.ClientID %>"></label>
                        <asp:DropDownList ID="ddlAccountType" runat="server" CssClass="form-control">
                            <asp:ListItem Text="Lang.NaturalPerson" Value="1" />
                            <asp:ListItem Text="Lang.LegalPerson" Value="2" />
                        </asp:DropDownList>
                    </div>

                    <!-- National Code -->
                    <div class="form-group">
                        <label class="nationalcodelabel" for="<%= txtNationalCode.ClientID %>"></label>
                        <span class="text-danger">*</span>
                        <asp:TextBox ID="txtNationalCode" runat="server" CssClass="form-control nationalcodebox" placeholder="" />
                    </div>

                    <!-- Address -->
                    <div class="form-group">
                        <label class="addresslabel" for="<%= txtAddress.ClientID %>"></label>
                        <asp:TextBox ID="txtAddress" runat="server" CssClass="form-control addressbax" placeholder="" />
                    </div>

                    <!-- Mobile -->
                    <div class="form-group">
                        <label class="mobilelabel" for="<%= txtMobile.ClientID %>"></label>
                        <span class="text-danger">*</span>
                        <asp:TextBox ID="txtMobile" runat="server" CssClass="form-control" placeholder="۰۹xxxxxxxxx" />
                    </div>

                    <!-- Mobile Captcha -->
                    <div class="form-group">
                        <div class="captcha-row">
                            <div class="flex-grow-1">
                                <asp:TextBox ID="txtCaptchaMobile" runat="server" CssClass="form-control captchabox" placeholder="" />
                            </div>
                            <asp:Image ID="imgCaptchaMobile" runat="server"
                                CssClass="captcha-img"
                                ImageUrl="Captcha.ashx?type=mobile" />
                            <button type="button" class="btn btn-default captcha-refresh caprefresh"
                                onclick="refreshCaptcha('<%= imgCaptchaMobile.ClientID %>','mobile')">
                                ↻
                            </button>
                        </div>

                        <asp:UpdatePanel ID="upSendCode" runat="server" UpdateMode="Conditional">
                            <ContentTemplate>
                                <%--<input type="button" class="btn btn-info btn-block sendcode" />--%>
                                <asp:Button ID="btnSendCode" runat="server" CssClass="btn btn-info btn-block sendcode" Text="Lang.Send Lang.Code Lang.Confrim" OnClick="btnSendCode_Click" />

                                <div id="divTimer" class="timer-text hidden">
                                    <span id="countdown">300</span>
                       
                                </div>

                                <asp:Label ID="lblSendMessage" runat="server" />
                            </ContentTemplate>
                            <Triggers>
                                <asp:AsyncPostBackTrigger ControlID="btnSendCode" EventName="Click" />
                            </Triggers>
                        </asp:UpdatePanel>
                        <br />
                        <!-- SMS Verify Code -->
                        <div class="form-group">
                            <asp:TextBox ID="txtVerifyCode" runat="server" CssClass="form-control verifybox" placeholder="" />
                        </div>

                        <asp:Button ID="btnRegister" runat="server"
                            CssClass="btn btn-success btn-block"
                            Text="Lang.FinalRegistration"
                            OnClick="btnRegister_Click" />

                    </div>
                </div>
            </div>
        </div>
    </form>
    <script type="text/javascript">

        $(function () {
            $('.usernamelabel').text(Lang.Username);
            $('.usernamebox').attr('placeholder', Lang.Username);

            $('.passwordlabel').text(Lang.Password);
            $('.passwordbox').attr('placeholder', Lang.Password);

            $('.password2label').text(Lang.Password2);
            $('.password2box').attr('placeholder', Lang.Password2);

            $('.companylabel').text(Lang.CompanyName);
            $('.companybox').attr('placeholder', Lang.CompanyName);

            $('.accounttypelabel').text(Lang.AccountType);

            $('.nationalcodelabel').text(Lang.NationalCode);
            $('.nationalcodebox').attr('placeholder', Lang.NationalCode);

            $('.addresslabel').text(Lang.Address);
            $('.addressbox').attr('placeholder', Lang.Address);

            $('.mobilelabel').text(Lang.Mobile);

            $('.captchabox').attr('placeholder', Lang.EnterCaptchaCode);
            $('.verifybox').attr('placeholder', Lang.EnterVerificationCode);
        });
        function refreshCaptcha(imgId, type) {
            document.getElementById(imgId).src =
                'Captcha.ashx?type=' + type + '&t=' + new Date().getTime();
        }
        function stopTimer() {
            var $btn = $('.sendcode');
            $btn.removeAttr('disabled');
            $btn.removeClass('btn-disabled-custom');
            $('#divTimer').addClass('hidden');
            $('.caprefresh').click();
            $('.captchabox').val('');
        }
        var timerInterval = null; // Global to allow clearing if needed
        function startTimer() {
            var $btn = $('.sendcode');

            // Disable button
            $btn.addClass('btn-disabled-custom');
            $btn.val(Lang.Sending + ' ' + Lanf.VerificationCode + '...');
            $btn.attr('disabled', 'disabled');

            // Show timer message
            $('#divTimer').removeClass('hidden');

            var timeLeft = 300;
            var $countdown = $('#countdown');

            // Clear any existing timer
            if (timerInterval) clearInterval(timerInterval);

            timerInterval = setInterval(function () {
                timeLeft--;
                $countdown.text(timeLeft);

                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    timerInterval = null;

                    $btn.removeAttr('disabled');
                    $btn.removeClass('btn-disabled-custom');
                    $btn.val(Lang.Send + ' ' + Lanf.Re + ' ' + Lang.VerificationCode);

                    $('#divTimer').addClass('hidden');
                    $('.caprefresh').click();
                    $('.captchabox').val('');
                }
            }, 1000);
        }
    </script>
</body>
</html>
