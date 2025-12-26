<%@ page language="C#" autoeventwireup="true" inherits="_Default, accounting" %>

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" lang="fa" dir="rtl">
<head runat="server">
    <meta charset="utf-8" />
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <title>ورود به سامانه مودیان مالیاتی</title>

    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
    <link href="styles/bootstrap.css" rel="stylesheet" />
    <link href="styles/bootstrap-rtl.css" rel="stylesheet" />

    <style type="text/css">
        :root {
            --primary-color: #c28a0d;
            --primary-strong: #d4a017;
            --primary-gradient: linear-gradient(135deg, #c28a0d, #e3b647);
            --secondary-color: #0e5e8f;
            --bg-overlay: rgba(255, 255, 255, 0.75);
            --card-bg: rgba(255, 255, 255, 0.92);
            --text-main: #1f2937;
            --text-secondary: #6b7280;
            --input-bg: rgba(255, 255, 255, 0.65);
            --input-border: #e5e7eb;
            --input-focus-border: #c28a0d;
            --shadow: 0 22px 48px rgba(0, 0, 0, 0.16);
            --blur-strength: 12px;
        }

        body.dark-mode {
            --bg-overlay: rgba(0, 0, 0, 0.65);
            --card-bg: rgba(26, 26, 26, 0.9);
            --text-main: #f3f4f6;
            --text-secondary: #9ca3af;
            --input-bg: rgba(255, 255, 255, 0.06);
            --input-border: #4b5563;
            --input-focus-border: #e3b647;
            --shadow: 0 22px 48px rgba(0, 0, 0, 0.55);
        }

        @font-face {
            font-family: "peyvand";
            src: url('fonts/IRANSansWeb.eot');
            src: url('fonts/IRANSansWeb.eot?#iefix') format('embedded-opentype'),
                 url('fonts/IRANSansWeb.woff') format('woff'),
                 url('fonts/IRANSansWeb.ttf') format('truetype');
        }

        * { box-sizing: border-box; }

        body {
            font-family: "peyvand", "IRANSansWeb", Tahoma, sans-serif;
            margin: 0;
            padding: 0;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            overflow-x: hidden;
            background-color: #0b1826;
        }

        .bg-fixed {
            position: fixed;
            inset: 0;
            background: url('img/1bg-min.png') no-repeat center center;
            background-size: cover;
            z-index: -2;
        }

        .bg-overlay {
            position: fixed;
            inset: 0;
            background: radial-gradient(120% 120% at 20% 20%, rgba(194, 138, 13, 0.25), transparent 45%),
                        radial-gradient(120% 120% at 80% 0%, rgba(14, 94, 143, 0.35), transparent 40%),
                        linear-gradient(145deg, rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.75));
            backdrop-filter: blur(4px);
            z-index: -1;
            transition: all 0.5s ease;
        }

        body.dark-mode .bg-overlay {
            background: linear-gradient(135deg, rgba(0, 10, 30, 0.85), rgba(0, 0, 0, 0.9));
        }

        .main-wrapper {
            position: relative;
            z-index: 1;
            width: 100%;
            max-width: 460px;
            padding: 20px;
        }

        .login-card {
            background: var(--card-bg);
            backdrop-filter: blur(var(--blur-strength));
            -webkit-backdrop-filter: blur(var(--blur-strength));
            border-radius: 26px;
            box-shadow: var(--shadow);
            border: 1px solid rgba(255, 255, 255, 0.2);
            overflow: hidden;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card-header-custom {
            background: var(--primary-gradient);
            padding: 42px 32px;
            text-align: center;
            position: relative;
            border-bottom-left-radius: 50% 22px;
            border-bottom-right-radius: 50% 22px;
        }

        .card-header-custom img {
            max-height: 80px;
            filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.2)) brightness(0) invert(1);
            margin-bottom: 16px;
            transition: transform 0.3s;
        }

        .card-header-custom:hover img { transform: scale(1.05); }

        .card-header-custom h2 {
            margin: 0;
            font-size: 1.45rem;
            font-weight: 800;
            color: #ffffff;
            letter-spacing: -0.4px;
        }

        .card-body-custom { padding: 40px 32px; }

        .form-group-custom { margin-bottom: 20px; }

        .input-group-custom {
            display: flex;
            align-items: center;
            background: var(--input-bg);
            border: 1px solid var(--input-border);
            border-radius: 14px;
            padding: 6px 16px;
            transition: all 0.3s ease;
        }

        .input-group-custom:focus-within {
            border-color: var(--input-focus-border);
            box-shadow: 0 0 0 4px rgba(194, 138, 13, 0.18);
            background: var(--card-bg);
            transform: translateY(-1px);
        }

        .input-icon {
            color: var(--text-secondary);
            font-size: 1.1rem;
            margin-left: 12px;
            transition: color 0.3s;
        }

        .input-group-custom:focus-within .input-icon { color: var(--primary-color); }

        .form-control-custom {
            border: none;
            background: transparent;
            width: 100%;
            height: 48px;
            font-size: 0.95rem;
            color: var(--text-main);
            outline: none;
            font-family: "peyvand", "IRANSansWeb", Tahoma, sans-serif;
            direction: rtl;
            text-align: right;
        }

        .form-control-custom::placeholder { color: #9ca3af; }

        .form-control-custom option { background-color: #fff; color: #333; }
        body.dark-mode .form-control-custom option { background-color: #2c2c2c; color: #fff; }

        select.form-control-custom {
            -webkit-appearance: none;
            -moz-appearance: none;
            appearance: none;
            cursor: pointer;
            background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
            background-repeat: no-repeat;
            background-position: left 10px center;
            background-size: 16px;
            padding-left: 30px;
        }

        .dark-mode select.form-control-custom {
            background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
        }

        .password-toggle {
            cursor: pointer;
            color: var(--text-secondary);
            padding: 8px;
            border-radius: 50%;
            transition: background 0.2s;
        }

        .password-toggle:hover {
            background: rgba(0, 0, 0, 0.05);
            color: var(--primary-color);
        }

        .btn-custom {
            background: var(--primary-gradient);
            color: white;
            border: none;
            border-radius: 14px;
            height: 54px;
            width: 100%;
            font-size: 1.05rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 6px 18px rgba(194, 138, 13, 0.35);
            font-family: "peyvand", Tahoma, sans-serif;
            margin-top: 12px;
        }

        .btn-custom:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 24px rgba(194, 138, 13, 0.4);
            filter: brightness(1.05);
        }

        .btn-custom:active { transform: translateY(0); }

        .btn-custom:disabled {
            background: #9ca3af;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }

        .btn-group-actions {
            display: flex;
            gap: 10px;
            margin-top: 15px;
            flex-wrap: wrap;
        }

        .btn-secondary-custom {
            background: transparent;
            border: 2px solid var(--input-border);
            color: var(--text-main);
            box-shadow: none;
        }

        .btn-secondary-custom:hover {
            background: var(--input-bg);
            border-color: var(--text-secondary);
            color: var(--text-main);
            transform: translateY(-2px);
            box-shadow: none;
        }

        .footer-links {
            margin-top: 25px;
            text-align: center;
            font-size: 0.9rem;
        }

        .footer-links a {
            color: var(--text-secondary);
            text-decoration: none;
            margin: 0 10px;
            font-weight: 600;
            transition: color 0.2s;
            position: relative;
        }

        .footer-links a:hover { color: var(--primary-color); }

        .footer-links a::after {
            content: '';
            position: absolute;
            width: 0;
            height: 1px;
            bottom: -2px;
            left: 0;
            background: var(--primary-color);
            transition: width 0.3s;
        }

        .footer-links a:hover::after { width: 100%; }

        .theme-switch {
            position: absolute;
            top: 24px;
            left: 24px;
            z-index: 100;
            background: rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(10px);
            border-radius: 50%;
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            color: #fff;
            border: 1px solid rgba(255, 255, 255, 0.25);
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
            transition: all 0.3s;
        }

        .theme-switch:hover {
            background: rgba(255, 255, 255, 0.32);
            transform: rotate(12deg) scale(1.08);
        }

        .loader-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.7);
            z-index: 9999;
            display: none;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            backdrop-filter: blur(8px);
        }

        .spinner-custom {
            width: 60px;
            height: 60px;
            border: 5px solid rgba(255, 255, 255, 0.12);
            border-left-color: var(--primary-color);
            border-radius: 50%;
            animation: spin 0.8s ease infinite;
        }

        .loading-text {
            margin-top: 20px;
            color: #fff;
            font-weight: bold;
            letter-spacing: 1px;
        }

        @keyframes spin { 100% { transform: rotate(360deg); } }

        #SoftwareTitle,
        #mUsernamelbl,
        #mPasswordlbl,
        #Label2,
        #mDBslbl,
        #mLangslbl,
        #Label1 {
            display: none;
        }

        #copyright {
            text-align: center;
            font-size: 12px;
            color: rgba(255, 255, 255, 0.7);
            margin-top: 20px;
        }

        @media (max-width: 480px) {
            .main-wrapper { padding: 15px; max-width: 100%; }
            .login-card { border-radius: 20px; }
            .card-header-custom { padding: 30px 20px; }
            .card-header-custom h2 { font-size: 1.2rem; }
            .theme-switch { top: 15px; left: 15px; width: 40px; height: 40px; }
        }
    </style>
</head>
<body>
    <div class="bg-fixed"></div>
    <div class="bg-overlay"></div>

    <div class="theme-switch" onclick="toggleTheme()" title="تغییر تم">
        <i class="fas fa-moon" id="themeIcon"></i>
    </div>

    <div class="loader-overlay" id="loadingOverlay">
        <div class="spinner-custom"></div>
        <div class="loading-text">لطفا صبر کنید...</div>
    </div>

    <div class="main-wrapper">
        <form id="form1" runat="server">
            <h1 ID="SoftwareTitle" runat="server"></h1>

            <div class="login-card">
                <div class="card-header-custom">
                    <img src='<%= ResolveUrl("~/img/logox-removebg-preview.png") %>' alt="Logo" onerror="this.style.display='none'" />
                    <div id="logocontainer" runat="server">
                        <h2>سامانه مودیان مالیاتی</h2>
                    </div>
                </div>

                <div class="card-body-custom">
                    <asp:Panel ID="panelMainBox" runat="server">
                        <div class="form-group-custom">
                            <div class="input-group-custom">
                                <span class="input-icon"><i class="fas fa-user"></i></span>
                                <asp:Label runat="server" ID="mUsernamelbl"></asp:Label>
                                <asp:TextBox runat="server" ID="mUsername" CssClass="form-control-custom" MaxLength="20" placeholder="نام کاربری / شناسه ملی" />
                            </div>
                        </div>

                        <div class="form-group-custom">
                            <div class="input-group-custom">
                                <span class="input-icon"><i class="fas fa-lock"></i></span>
                                <asp:Label runat="server" ID="mPasswordlbl"></asp:Label>
                                <asp:TextBox runat="server" ID="mPassword" TextMode="Password" CssClass="form-control-custom" MaxLength="15" placeholder="کلمه عبور" />
                                <i class="fas fa-eye-slash password-toggle" onclick="togglePassword()"></i>
                            </div>
                        </div>

                        <asp:Panel ID="panelBranch" Visible="false" runat="server">
                            <div class="form-group-custom">
                                <div class="input-group-custom">
                                    <span class="input-icon"><i class="fas fa-code-branch"></i></span>
                                    <asp:Label runat="server" ID="Label2">شعبه</asp:Label>
                                    <asp:DropDownList runat="server" ID="mBranch" CssClass="form-control-custom"></asp:DropDownList>
                                </div>
                            </div>
                        </asp:Panel>

                        <asp:Panel ID="panelDBs" runat="server" Visible="true">
                            <div class="form-group-custom">
                                <div class="input-group-custom">
                                    <span class="input-icon"><i class="fas fa-database"></i></span>
                                    <asp:Label runat="server" ID="mDBslbl">دیتابیس</asp:Label>
                                    <asp:DropDownList runat="server" ID="mDBs" CssClass="form-control-custom"></asp:DropDownList>
                                </div>
                            </div>
                        </asp:Panel>

                        <asp:Panel ID="panelLanguage" runat="server">
                            <div class="form-group-custom">
                                <div class="input-group-custom">
                                    <span class="input-icon"><i class="fas fa-globe"></i></span>
                                    <asp:Label runat="server" ID="mLangslbl">زبان</asp:Label>
                                    <asp:DropDownList runat="server" ID="mLangs" CssClass="form-control-custom"></asp:DropDownList>
                                </div>
                            </div>
                        </asp:Panel>

                        <asp:Panel runat="server" ID="panelDemo">
                            <div class="form-group-custom">
                                <div class="input-group-custom">
                                    <span class="input-icon"><i class="fas fa-info-circle"></i></span>
                                    <asp:Label runat="server" ID="Label1">سطح دمو</asp:Label>
                                    <asp:DropDownList runat="server" ID="mDemoLevel" CssClass="form-control-custom">
                                        <asp:ListItem Value="-1" Text="انتخاب سطح دمو..." />
                                        <asp:ListItem Value="100" Text="Lang.DL100" />
                                        <asp:ListItem Value="110" Text="Lang.DL110" />
                                        <asp:ListItem Value="101" Text="Lang.DL101" />
                                        <asp:ListItem Value="111" Text="Lang.DL111" />
                                        <asp:ListItem Value="200" Text="Lang.DL200" />
                                        <asp:ListItem Value="210" Text="Lang.DL210" />
                                        <asp:ListItem Value="201" Text="Lang.DL201" />
                                        <asp:ListItem Value="211" Text="Lang.DL211" />
                                        <asp:ListItem Value="300" Text="Lang.DL300" />
                                        <asp:ListItem Value="310" Text="Lang.DL310" />
                                        <asp:ListItem Value="301" Text="Lang.DL301" />
                                        <asp:ListItem Value="311" Text="Lang.DL311" />
                                    </asp:DropDownList>
                                </div>
                                <asp:RequiredFieldValidator InitialValue="-1" ID="Req_ID" Display="Dynamic" runat="server" ControlToValidate="mDemoLevel" ErrorMessage="*" CssClass="text-danger"></asp:RequiredFieldValidator>
                            </div>
                        </asp:Panel>

                        <div style="margin-top: 26px;">
                            <asp:Button runat="server" ID="doLogin" OnClick="doLogin_Click" onClientClick="return showLoading(this);" Text="ورود به حساب کاربری" CssClass="btn-custom"></asp:Button>
                        </div>

                        <div class="footer-links">
                            <a href="#">فراموشی رمز عبور</a> | <a runat="server" id="UserRegistrationLink" href="./UserRegistration.aspx">ثبت نام</a>
                        </div>

                        <asp:Label runat="server" ID="NewVersionMessage" CssClass="text-danger text-center center-block" style="margin-top:15px; display:block; font-size: 0.9rem;"></asp:Label>

                        <div class="btn-group-actions">
                            <asp:Button runat="server" ID="Yes" Visible="false" OnClick="doYes_Click" Text="بله" CssClass="btn-custom yes-button" OnClientClick="return showLoading(this);"></asp:Button>
                            <asp:Button runat="server" ID="No" Visible="false" OnClick="doNo_Click" Text="خیر" CssClass="btn-custom btn-secondary-custom" OnClientClick="return showLoading(this);"></asp:Button>
                            <asp:Button runat="server" ID="Force" Visible="false" OnClick="doForce_Click" Text="تایید" CssClass="btn-custom yes-button" OnClientClick="return showLoading(this);"></asp:Button>
                            <asp:Button runat="server" ID="DBUpdate" Visible="false" OnClick="doDBUpdate_Click" Text="تایید آپدیت" CssClass="btn-custom yes-button" OnClientClick="return showLoading(this);"></asp:Button>
                        </div>
                    </asp:Panel>
                </div>
            </div>

            <div id="copyright" runat="server">
                <JP:Copyright runat="server" />
            </div>

            <asp:Panel runat="server" ID="panelMessage" Visible="False" EnableViewState="False" style="max-width:440px; margin: 20px auto; padding: 15px; background: rgba(254, 226, 226, 0.9); color: #b91c1c; border-radius: 12px; text-align: center; border: 1px solid #fecaca; backdrop-filter: blur(5px);">
                <asp:Label runat="server" ID="mMsg"></asp:Label>
            </asp:Panel>
        </form>
    </div>

    <script src="js/jquery-1.9.1.js" type="text/javascript"></script>
    <script src="js/lang/fa.js" type="text/javascript"></script>
    <script type="text/javascript">
        $(document).ready(function () {
            $("#loadingOverlay").fadeOut();
            $('#<%= mUsername.ClientID %>').focus().select();
        });

        function showLoading(btn) {
            if (typeof (Page_ClientValidate) == 'function') {
                if (Page_ClientValidate() == false) { return false; }
            }
            $("#loadingOverlay").css('display', 'flex').hide().fadeIn(200);
            return true;
        }

        function togglePassword() {
            var input = document.getElementById('<%= mPassword.ClientID %>');
            var icon = document.querySelector('.password-toggle');
            if (input.type === "password") {
                input.type = "text";
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            } else {
                input.type = "password";
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            }
        }

        function toggleTheme() {
            var body = document.body;
            body.classList.toggle("dark-mode");
            var icon = document.getElementById('themeIcon');
            if (body.classList.contains("dark-mode")) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        }

        // On login landing, clear sidebar state so it starts fully open
        document.cookie = "collapsed=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        try { localStorage.removeItem('sidebar_sub_state_v1'); } catch (e) { }
    </script>
</body>
</html>
