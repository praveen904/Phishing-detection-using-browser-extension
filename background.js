// Phishing Detection Service Worker

// Known phishing indicators
const phishingIndicators = {
    suspiciousDomains: [
        'bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd'
    ],
    suspiciousKeywords: [
        'verify', 'update', 'suspended', 'expired', 'urgent', 'limited',
        'click-here', 'confirm', 'account', 'security', 'login', 'password'
    ],
    suspiciousTLDs: [
        '.tk', '.ml', '.ga', '.cf', '.gq', '.xyz', '.top', '.click', '.download'
    ]
};

// Legitimate domains (whitelist)
const legitimateDomains = [
    'google.com', 'microsoft.com', 'apple.com', 'amazon.com', 'facebook.com',
    'twitter.com', 'linkedin.com', 'github.com', 'stackoverflow.com', 'wikipedia.org'
];

// Analyze URL for phishing indicators
function analyzeURL(url) {
    try {
        const urlObj = new URL(url);
        const hostname = urlObj.hostname.toLowerCase();
        const pathname = urlObj.pathname.toLowerCase();
        const searchParams = urlObj.search.toLowerCase();
        const fullURL = url.toLowerCase();

        let riskScore = 0;
        const issues = [];

    // Check 1: Suspicious TLD
    const suspiciousTLD = phishingIndicators.suspiciousTLDs.some(tld => 
        hostname.endsWith(tld)
    );
    if (suspiciousTLD) {
        riskScore += 25;
        issues.push('Suspicious top-level domain detected');
    }

    // Check 2: URL shortening services
    const isShortened = phishingIndicators.suspiciousDomains.some(domain => 
        hostname.includes(domain)
    );
    if (isShortened) {
        riskScore += 20;
        issues.push('URL shortening service detected (may hide destination)');
    }

    // Check 3: IP address instead of domain
    const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (ipPattern.test(hostname)) {
        riskScore += 30;
        issues.push('IP address used instead of domain name');
    }

    // Check 4: Suspicious keywords in path/query
    const keywordCount = phishingIndicators.suspiciousKeywords.filter(keyword => 
        pathname.includes(keyword) || searchParams.includes(keyword)
    ).length;
    if (keywordCount > 0) {
        riskScore += keywordCount * 5;
        issues.push(`${keywordCount} suspicious keyword(s) found in URL`);
    }

    // Check 5: Subdomain count (too many subdomains)
    const subdomainCount = hostname.split('.').length - 2;
    if (subdomainCount > 3) {
        riskScore += 15;
        issues.push('Excessive subdomains detected');
    }

    // Check 6: HTTPS check
    if (urlObj.protocol !== 'https:') {
        riskScore += 20;
        issues.push('Connection is not secure (HTTP instead of HTTPS)');
    }

    // Check 7: Domain age indicator (very long or very short domains)
    const domainParts = hostname.split('.');
    const mainDomain = domainParts[domainParts.length - 2] || '';
    if (mainDomain.length > 20 || mainDomain.length < 3) {
        riskScore += 10;
        issues.push('Unusual domain name length');
    }

    // Check 8: Homograph attack (mixed scripts)
    const hasMixedScripts = /[^\x00-\x7F]/.test(hostname);
    if (hasMixedScripts) {
        riskScore += 25;
        issues.push('Non-ASCII characters detected (possible homograph attack)');
    }

    // Check 9: Typosquatting patterns
    const typosquattingPatterns = [
        /g00gle/, /faceb00k/, /micr0soft/, /amaz0n/, /paypa1/
    ];
    const hasTyposquatting = typosquattingPatterns.some(pattern => 
        hostname.match(pattern)
    );
    if (hasTyposquatting) {
        riskScore += 35;
        issues.push('Possible typosquatting detected');
    }

    // Check 10: Legitimate domain check
    const isLegitimate = legitimateDomains.some(domain => 
        hostname.includes(domain) || hostname.endsWith('.' + domain)
    );
    if (isLegitimate && riskScore < 30) {
        riskScore = Math.max(0, riskScore - 20);
    }

    // Normalize risk score to 0-100
    riskScore = Math.min(100, Math.max(0, riskScore));

    // Determine if phishing (threshold: 40)
    const isPhishing = riskScore >= 40;

    return {
        isPhishing,
        riskScore: Math.round(riskScore),
        issues,
        url: url
    };
    } catch (error) {
        console.error('Error analyzing URL:', error);
        return {
            isPhishing: false,
            riskScore: 0,
            issues: ['Unable to analyze URL'],
            url: url
        };
    }
}

// Listen for messages from popup and content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('Background script received message:', request);
    
    if (request.action === 'analyzeURL') {
        try {
            const result = analyzeURL(request.url);
            console.log('Analysis result:', result);
            sendResponse(result);
            return true; // Keep channel open for async response
        } catch (error) {
            console.error('Error in background script:', error);
            sendResponse({
                isPhishing: false,
                riskScore: 0,
                issues: ['Error analyzing URL: ' + error.message],
                url: request.url
            });
            return true;
        }
    } else {
        // Return false if we don't handle the message
        return false;
    }
});

// Monitor navigation and warn on suspicious URLs
chrome.webNavigation.onBeforeNavigate.addListener((details) => {
    if (details.frameId === 0) { // Main frame only
        const result = analyzeURL(details.url);
        
        if (result.isPhishing) {
            // Store warning for content script
            chrome.storage.local.set({
                [`warning_${details.tabId}`]: {
                    url: details.url,
                    riskScore: result.riskScore,
                    issues: result.issues
                }
            });
        }
    }
});

// Clean up warnings when tab is closed
chrome.tabs.onRemoved.addListener((tabId) => {
    chrome.storage.local.remove(`warning_${tabId}`);
});

