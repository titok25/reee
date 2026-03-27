function facebookApi() {}

facebookApi.prototype = {

    init: function(fbid, facebookId) {
        (function(d, s, id) {
            var js, fjs = d.getElementsByTagName(s)[0];
            if (d.getElementById(id)) return;
            js = d.createElement(s);
            js.id = id;
            js.src = "//connect.facebook.net/en_US/sdk.js";
            fjs.parentNode.insertBefore(js, fjs);
        }(document, 'script', 'facebook-jssdk'));

        var thisObject = this;

        window.fbAsyncInit = function() {
            FB.init({
                appId: fbid,
                cookie: true, // enable cookies to allow the server to access the session
                xfbml: true, // parse social plugins on this page
                version: 'v2.8' // use graph api version 2.8
            });
            if (facebookId != undefined) {
                FB.getLoginStatus(function(response) {
                    thisObject.loginFacebookFromRegister(facebookId);
                });
            }
        }
    },

    statusChangeCallback: function(response) {
        if (response.status === 'connected') {
            // Logged into your app and Facebook.
            this.loginFacebook();
        } else {
            // The person is not logged into your app or we are unable to tell.
            alert('Please log into this app.');
        }
    },

    loginFacebook: function() {
        FB.api('/me', {
            fields: 'id, birthday, email, first_name, gender, last_name, picture'
        }, function(response) {
            $.ajax({
                type: "POST",
                url: '/login/facebook',
                data: {
                    facebook_id: response.id
                },
                dataType: 'json',
                beforeSend: function() {},
                success: function(json) {
                    ajaxLoader.ajaxStop();
                    if (json.status == false) {
                        var body = "<div class='facebook_login' id='facebook_connect'>"

                            +
                            "<div class='row'>" +
                            "<div class='col-md-12'>" +
                            "<div class='msg-sucesso erro' id='error-message'></div>" +
                            "</div>" +
                            "</div>"

                            +
                            "<div class='row'>" +
                            "<div class='col-md-12'>" +
                            "<div class='alert'>" +
                            "<h3>" + translate['facebook_association_header1'] + "</h3>" +
                            "<p>" + translate['facebook_association_header2'] + "</p>" +
                            "</div>" +
                            "</div>" +
                            "</div>"

                            +
                            "<div class='row'>"

                            +
                            "<div class='col-md-6'>" +
                            "<div class='croppie-container facebook_connect'>" +
                            "<h3>Seu Facebook</h3>" +
                            "<br><figure><img class='avatar_facebook' src='" + response.picture.data.url + "'></figure><br><br>" +
                            response.first_name + ' ' + response.last_name +
                            "</div>" +
                            "</div>"

                            +
                            "<div class='col-md-6'>" +
                            "<h4>Seu login FutebolCard</h4>" +
                            "<form method='POST' action='/login/add-facebook-to-user'>"

                            +
                            "<div class='form-group'>" +
                            "<label>Usuário:</label>" +
                            "<input id='user' type='text' name='user'>" +
                            "</div>" +
                            "<div class='form-group'>" +
                            "<label>Senha:</label>" +
                            "<input id='pass' type='password' name='pass'>" +
                            "</div>" +
                            "<div class='form-group pass'>" +
                            "<label></label>" +
                            "<a href='/forgot-my-password'>Esqueci minha senha</a>" +
                            "</div>"

                            +
                            "<input type='hidden' name='facebook_id' value='" + response.id + "'>"

                            +
                            "</form>" +
                            "</div>"

                            +
                            "</div>"

                            +
                            "</div>";

                        var modal = new Modal({
                            title: 'Facebook login',
                            body: body,
                            confirm: function() {
                                $('#facebook_connect').find('form').submit();
                            }
                        });
                        modal.show();

                        $('#facebook_connect').find('form').submit(function(e) {
                            e.preventDefault();
                            $.ajax({
                                type: "POST",
                                url: $('#facebook_connect').find('form').attr('action'),
                                data: $('#facebook_connect').find('form').serialize(),
                                success: function(json) {
                                    if (json.status == true) {
                                        location.href = json.url;
                                    } else {
                                        if (json.message == 'invalid_user') {
                                            $('#facebook_connect').find('#error-message').html(translate['facebook_association_invalid_user']);
                                        }
                                    }
                                }
                            });
                        });
                    }
                    if (json.status == true) {
                        location.href = json.url;
                    }

                }
            });
        });
    },

    loginFacebookFromRegister: function(id) {
        FB.api('/' + id, {
            fields: 'id, birthday, email, first_name, gender, last_name, picture'
        }, function(response) {
            console.log(response);
            $.ajax({
                type: "POST",
                url: '/login/facebook',
                data: {
                    facebook_id: response.id
                },
                dataType: 'json',
                beforeSend: function() {},
                success: function(json) {
                    ajaxLoader.ajaxStop();
                    if (json.status == false) {
                        var body = "<div class='facebook_login' id='facebook_connect'>"

                            +
                            "<div class='row'>" +
                            "<div class='col-md-12'>" +
                            "<div class='msg-sucesso erro' id='error-message'></div>" +
                            "</div>" +
                            "</div>"

                            +
                            "<div class='row'>" +
                            "<div class='col-md-12'>" +
                            "<div class='alert'>" +
                            "<h3>" + translate['facebook_association_header1'] + "</h3>" +
                            "<p>" + translate['facebook_association_header2'] + "</p>" +
                            "</div>" +
                            "</div>" +
                            "</div>"

                            +
                            "<div class='row'>"

                            +
                            "<div class='col-md-6'>" +
                            "<div class='croppie-container facebook_connect'>" +
                            "<h3>Seu Facebook</h3>" +
                            "<br><figure><img class='avatar_facebook' src='" + response.picture.data.url + "'></figure><br><br>" +
                            response.first_name + ' ' + response.last_name +
                            "</div>" +
                            "</div>"

                            +
                            "<div class='col-md-6'>" +
                            "<h4>Seu login FutebolCard</h4>" +
                            "<form method='POST' action='/login/add-facebook-to-user'>"

                            +
                            "<div class='form-group'>" +
                            "<label>Usuário:</label>" +
                            "<input id='user' type='text' name='user'>" +
                            "</div>" +
                            "<div class='form-group'>" +
                            "<label>Senha:</label>" +
                            "<input id='pass' type='password' name='pass'>" +
                            "</div>" +
                            "<div class='form-group pass'>" +
                            "<label></label>" +
                            "<a href='/forgot-my-password'>Esqueci minha senha</a>" +
                            "</div>"

                            +
                            "<input type='hidden' name='facebook_id' value='" + response.id + "'>"

                            +
                            "</form>" +
                            "</div>"

                            +
                            "</div>"

                            +
                            "</div>";

                        var modal = new Modal({
                            title: 'Facebook login',
                            body: body,
                            confirm: function() {
                                $('#facebook_connect').find('form').submit();
                            }
                        });
                        modal.show();

                        $('#facebook_connect').find('form').submit(function(e) {
                            e.preventDefault();
                            $.ajax({
                                type: "POST",
                                url: $('#facebook_connect').find('form').attr('action'),
                                data: $('#facebook_connect').find('form').serialize(),
                                success: function(json) {
                                    if (json.status == true) {
                                        location.href = json.url;
                                    } else {
                                        if (json.message == 'invalid_user') {
                                            $('#facebook_connect').find('#error-message').html(translate['facebook_association_invalid_user']);
                                        }
                                    }
                                }
                            });
                        });
                    }
                    if (json.status == true) {
                        location.href = json.url;
                    }

                }
            });
        });
    },

    checkLoginState: function() {
        var thisObject = this;
        FB.getLoginStatus(function(response) {
            thisObject.statusChangeCallback(response);
        });
    },

    register: function() {
        ajaxLoader.ajaxStart();
        var thisObject = this;
        FB.login(function(response) {
            if (response.authResponse) {
                FB.getLoginStatus(function(response) {
                    thisObject.completeForm(response);
                });
            } else {
                ajaxLoader.ajaxStop();
            }
        }, {
            scope: 'public_profile,email'
        });
    },

    openFacebookLogin: function() {
        ajaxLoader.ajaxStart();
        var thisObject = this;
        FB.login(function(response) {
            if (response.authResponse) {
                thisObject.checkLoginState();
            } else {
                ajaxLoader.ajaxStop();
            }
        }, {
            scope: 'public_profile,email'
        });
    },

    completeForm: function() {
        var thisObject = this;
        FB.api('/me', {
            fields: 'id, birthday, email, first_name, gender, last_name, location{location}'
        }, function(response) {
            $.ajax({
                type: "POST",
                url: '/register/facebook',
                data: {
                    user: response
                },
                success: function(html) {
                    ajaxLoader.ajaxStop();
                    if (html.message != undefined) {
                        var modal = new Modal({
                            title: 'Facebook login',
                            body: translate['facebook_registration_exists'],
                            buttonOK: false,
                            cancelText: 'OK'
                        });
                        modal.show();
                    } else {
                        ajaxLoader.ajaxStop();
                        $('#form-holder').html(html);
                        $('.nationality-holder').removeClass('hidden');
                        setMaskForms();

                        var modal = new Modal({
                            title: 'Facebook',
                            body: translate['facebook_registration_finish'],
                            buttonOK: true,
                            confirm: 'reload'

                        });
                        modal.show();
                    }
                }
            });
        });
    }
}

var facebookApi = new facebookApi();