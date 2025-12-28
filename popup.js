document.addEventListener('DOMContentLoaded', async () => {
    const statusCard = document.getElementById('statusCard');
    const statusIcon = document.getElementById('statusIcon');
    const statusText = document.getElementById('statusText');
    const urlDisplay = document.getElementById('urlDisplay');
    const detailsSection = document.getElementById('detailsSection');
    const riskScore = document.getElementById('riskScore');
    const issuesFound = document.getElementById('issuesFound');
    const issuesList = document.getElementById('issuesList');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const settingsBtn = document.getElementById('settingsBtn');
    const errorMessage = document.getElementById('errorMessage');

    // Show error message
    function showError(message) {
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.display = 'block';
            setTimeout(() => {
                errorMessage.style.display = 'none';
            }, 5000);
        }
        console.error(message);
    }

    // Analyze current tab URL (Firefox-compatible)
    function analyzeCurrentTab() {
        console.log('Starting analysis...');
        
        // Use callback-based API for Firefox compatibility
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            try {
                // Check for errors
                if (chrome.runtime && chrome.runtime.lastError) {
                    const errorMsg = chrome.runtime.lastError.message;
                    console.error('Tabs query error:', errorMsg);
                    showError('Error: ' + errorMsg);
                    updateStatus('error', 'Error getting tab', 'Unknown');
                    return;
                }
                
                // Validate tabs result
                if (!tabs) {
                    console.error('Tabs query returned null/undefined');
                    showError('Unable to get current tab. Please try again.');
                    updateStatus('error', 'No tabs found', 'Unknown');
                    return;
                }
                
                if (!Array.isArray(tabs)) {
                    console.error('Tabs query did not return an array:', typeof tabs);
                    showError('Invalid response from browser. Please try again.');
                    updateStatus('error', 'Invalid response', 'Unknown');
                    return;
                }
                
                if (tabs.length === 0) {
                    console.error('No active tabs found');
                    showError('No active tab found. Please navigate to a webpage.');
                    updateStatus('error', 'No active tab', 'Please open a webpage');
                    return;
                }
                
                const tab = tabs[0];
                console.log('Current tab:', tab);
                
                if (!tab || !tab.url) {
                    showError('Unable to get current tab URL. Make sure you are on a valid webpage.');
                    updateStatus('error', 'No URL found', 'Please navigate to a webpage');
                    return;
                }
                
                // Skip chrome://, about:, and file:// URLs
                if (tab.url.startsWith('chrome://') || 
                    tab.url.startsWith('about:') || 
                    tab.url.startsWith('moz-extension:') ||
                    tab.url.startsWith('file://')) {
                    showError('Cannot analyze this type of page. Please navigate to a regular website.');
                    updateStatus('error', 'Invalid page type', tab.url);
                    return;
                }
                
                console.log('Analyzing URL:', tab.url);
                analyzeURL(tab.url);
                
            } catch (error) {
                console.error('Error in analyzeCurrentTab callback:', error);
                showError('Error: ' + error.message);
                updateStatus('error', 'Error analyzing URL', 'Unknown');
            }
        });
    }

    // Analyze URL using background script (with fallback) - Firefox compatible
    function analyzeURL(url) {
        statusCard.className = 'status-card';
        statusIcon.textContent = '🔍';
        statusText.textContent = 'Analyzing URL...';
        urlDisplay.textContent = url;
        detailsSection.style.display = 'none';

        // Try to send message to background script (Firefox-compatible callback)
        try {
            chrome.runtime.sendMessage({
                action: 'analyzeURL',
                url: url
            }, (response) => {
                // Check for runtime errors (Firefox compatibility)
                if (chrome.runtime && chrome.runtime.lastError) {
                    console.warn('Background script error:', chrome.runtime.lastError.message);
                    // Fallback to local analysis
                    const localResult = analyzeURLLocal(url);
                    displayResults(localResult);
                } else if (response && typeof response === 'object' && response.riskScore !== undefined) {
                    // Valid response from background script
                    console.log('Got response from background script:', response);
                    displayResults(response);
                } else {
                    // No response or invalid response, use local analysis
                    console.warn('No valid response from background script, using local analysis');
                    const localResult = analyzeURLLocal(url);
                    displayResults(localResult);
                }
            });
        } catch (error) {
            console.warn('Error sending message:', error);
            // Fallback to local analysis
            const localResult = analyzeURLLocal(url);
            displayResults(localResult);
        }
    }

    // Local URL analysis (fallback if background script fails)
    function analyzeURLLocal(url) {
        try {
            const urlObj = new URL(url);
            const hostname = urlObj.hostname.toLowerCase();
            const pathname = urlObj.pathname.toLowerCase();
            const searchParams = urlObj.search.toLowerCase();

            let riskScore = 0;
            const issues = [];

            // Phishing indicators
            const suspiciousTLDs = ['.tk', '.ml', '.ga', '.cf', '.gq', '.xyz', '.top', '.click', '.download'];
            const suspiciousDomains = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd'];
            const suspiciousKeywords = ['verify', 'update', 'suspended', 'expired', 'urgent', 'limited', 'click-here', 'confirm', 'account', 'security', 'login', 'password'];

            // Check 1: Suspicious TLD
            if (suspiciousTLDs.some(tld => hostname.endsWith(tld))) {
                riskScore += 25;
                issues.push('Suspicious top-level domain detected');
            }

            // Check 2: URL shortening services
            if (suspiciousDomains.some(domain => hostname.includes(domain))) {
                riskScore += 20;
                issues.push('URL shortening service detected (may hide destination)');
            }

            // Check 3: IP address instead of domain
            const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
            if (ipPattern.test(hostname)) {
                riskScore += 30;
                issues.push('IP address used instead of domain name');
            }

            // Check 4: Suspicious keywords
            const keywordCount = suspiciousKeywords.filter(keyword => 
                pathname.includes(keyword) || searchParams.includes(keyword)
            ).length;
            if (keywordCount > 0) {
                riskScore += keywordCount * 5;
                issues.push(`${keywordCount} suspicious keyword(s) found in URL`);
            }

            // Check 5: Subdomain count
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

            // Check 7: Domain length
            const domainParts = hostname.split('.');
            const mainDomain = domainParts[domainParts.length - 2] || '';
            if (mainDomain.length > 20 || (mainDomain.length < 3 && mainDomain.length > 0)) {
                riskScore += 10;
                issues.push('Unusual domain name length');
            }

            // Check 8: Homograph attack
            if (/[^\x00-\x7F]/.test(hostname)) {
                riskScore += 25;
                issues.push('Non-ASCII characters detected (possible homograph attack)');
            }

            // Check 9: Typosquatting
            const typosquattingPatterns = [/g00gle/, /faceb00k/, /micr0soft/, /amaz0n/, /paypa1/];
            if (typosquattingPatterns.some(pattern => hostname.match(pattern))) {
                riskScore += 35;
                issues.push('Possible typosquatting detected');
            }

            // Normalize risk score
            riskScore = Math.min(100, Math.max(0, riskScore));
            const isPhishing = riskScore >= 40;

            return {
                isPhishing,
                riskScore: Math.round(riskScore),
                issues,
                url: url
            };
        } catch (error) {
            console.error('Local analysis error:', error);
            return {
                isPhishing: false,
                riskScore: 0,
                issues: ['Unable to analyze URL: ' + error.message],
                url: url
            };
        }
    }

    // Display analysis results
    function displayResults(result) {
        const { isPhishing, riskScore: score, issues, url } = result;

        urlDisplay.textContent = url;

        if (isPhishing) {
            statusCard.className = 'status-card danger';
            statusIcon.textContent = '⚠️';
            statusText.textContent = 'PHISHING DETECTED!';
        } else if (score > 30) {
            statusCard.className = 'status-card warning';
            statusIcon.textContent = '⚠️';
            statusText.textContent = 'SUSPICIOUS URL';
        } else {
            statusCard.className = 'status-card safe';
            statusIcon.textContent = '✅';
            statusText.textContent = 'SAFE URL';
        }

        // Show details
        detailsSection.style.display = 'block';
        riskScore.textContent = `${score}/100`;
        riskScore.style.color = score > 70 ? '#fa709a' : score > 30 ? '#fbc2eb' : '#84fab0';
        issuesFound.textContent = issues.length;

        // Display issues
        issuesList.innerHTML = '';
        if (issues.length > 0) {
            issues.forEach(issue => {
                const issueItem = document.createElement('div');
                issueItem.className = 'issue-item';
                issueItem.textContent = issue;
                issuesList.appendChild(issueItem);
            });
        } else {
            const noIssue = document.createElement('div');
            noIssue.className = 'issue-item';
            noIssue.style.borderLeftColor = '#84fab0';
            noIssue.textContent = 'No issues detected. This URL appears safe.';
            issuesList.appendChild(noIssue);
        }
    }

    // Update status
    function updateStatus(type, text, url) {
        statusCard.className = `status-card ${type}`;
        statusText.textContent = text;
        urlDisplay.textContent = url;
    }

    // Event listeners
    analyzeBtn.addEventListener('click', () => {
        console.log('Analyze button clicked');
        analyzeCurrentTab();
    });
    
    settingsBtn.addEventListener('click', () => {
        try {
            chrome.runtime.openOptionsPage();
        } catch (error) {
            console.log('Options page not available');
        }
    });

    // Auto-analyze on popup open (with delay to ensure DOM is ready)
    setTimeout(() => {
        try {
            analyzeCurrentTab();
        } catch (error) {
            console.error('Error in auto-analyze:', error);
            showError('Error: ' + error.message);
        }
    }, 100);
});

