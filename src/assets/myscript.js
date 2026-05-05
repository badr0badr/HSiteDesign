function preventAction(e=false) {
    if (e === true) {
        window.addEventListener('blur', () => {
            //window.location.href = 'http://horizon.runasp.net/#/login';
            //window.location.href = 'http://localhost:4200/#/login';
        });
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                //window.location.href = 'http://horizon.runasp.net/#/login';
            }
        });
    }
    console.log('Prevent action script loaded.');
}