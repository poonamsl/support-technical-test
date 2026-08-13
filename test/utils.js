const date = new Date().toISOString();
const brokenCapabilities = {
    'browserName': 'chrome',
    'platformName': 'macOS 13',
    'browserVersion': 'latest',
    'sauce:options': {
        'username': process.env.SAUCE_USERNAME,
        'accessKey': process.env.SAUCE_ACCESS_KEY,
        'name': 'Broken Search',
        //'tunnelName': 'test-tunnel',
        'screenResolution': '1280x960',
        'build': process.env.GITLAB_CI ? `${process.env.CI_JOB_NAME}-${date}` : `support-tech-test-${date}`
    }
};

const workingCapabilities = {
    'browserName': 'chrome',
    'platformName': 'macOS 13',
    'browserVersion': 'latest',
    'sauce:options': {
        'username': process.env.SAUCE_USERNAME,
        'accessKey': process.env.SAUCE_ACCESS_KEY,
        'name': 'Guinea-Pig Sauce',
        'screenResolution': '1280x960',
        'build': process.env.GITLAB_CI ? `${process.env.CI_JOB_NAME}-${date}` : `support-tech-test-${date}`
    }
};

exports.brokenCapabilities = brokenCapabilities
exports.workingCapabilities = workingCapabilities
