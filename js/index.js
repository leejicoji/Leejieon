$(document).ready(function() {
    // fullpage
	$('#fullpage').fullpage({
		//options here
        anchors:['section1', 'section2', 'section3', 'section4', 'section5', 'section6', 'section7' ],
        navigation: true,
        sectionsColor : ['#fff','#FBE3E4', '#A3A380', "#D6CE93 ", '#EFEBCE', '#c8aab2', '#fff', ,'rgb(128 128 128 / 25%)'],
        navigationTooltips: ['Home', 'About me', 'Whatcha','Donggubat','Mamonde','Design','DESIGN','COPYRIGHT'],
        slidesNavigation: true,
        loopTop: true,
        loopBottom: true
	});

    // fancybox
    $(".fancybox").fancybox();
    $(".design_wrap a").fancybox({
        openEffect	: 'elastic',
        closeEffect	: 'elastic',

        helpers : {
            title : {
                type : 'inside'
            }
        }
    });

});
