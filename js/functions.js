$(document).ready(function(){
    $('img[usemap]').rwdImageMaps();

    var md = new MobileDetect(window.navigator.userAgent);

    if (md.mobile() != null) {
        $('.download-link').hide();
        $('.only-mobile').css('display', 'block');
    }
});