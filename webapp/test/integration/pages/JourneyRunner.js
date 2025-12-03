sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"lhindcinema/test/integration/pages/ZCDS_EH_MOVIESMain"
], function (JourneyRunner, ZCDS_EH_MOVIESMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('lhindcinema') + '/test/flp.html#app-preview',
        pages: {
			onTheZCDS_EH_MOVIESMain: ZCDS_EH_MOVIESMain
        },
        async: true
    });

    return runner;
});

