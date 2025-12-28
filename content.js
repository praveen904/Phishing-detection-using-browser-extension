// Content Script for real-time URL monitoring

(function() {
    'use strict';

    // Check for phishing warnings
    chrome.runtime.sendMessage({
        action: 'analyzeURL',
        url: window.location.href
    }, (result) => {
        if (result && result.isPhishing) {
            showWarningBanner(result);
        }
    });

    // Function to show warning banner
    function showWarningBanner(result) {
        // Remove existing banner if any
        const existingBanner = document.getElementById('phishing-warning-banner');
        if (existingBanner) {
            existingBanner.remove();
        }

        // Create warning banner
        const banner = document.createElement('div');
        banner.id = 'phishing-warning-banner';
        banner.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
            color: white;
            padding: 15px 20px;
            text-align: center;
            z-index: 999999;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            font-size: 14px;
            font-weight: 600;
        `;

        const warningText = document.createElement('div');
        warningText.textContent = `⚠️ WARNING: This site may be a phishing attempt! Risk Score: ${result.riskScore}/100`;
        warningText.style.marginBottom = '10px';

        const issuesText = document.createElement('div');
        issuesText.textContent = `Issues: ${result.issues.join(', ')}`;
        issuesText.style.fontSize = '12px';
        issuesText.style.opacity = '0.9';

        const closeBtn = document.createElement('button');
        closeBtn.textContent = '✕';
        closeBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 15px;
            background: rgba(255, 255, 255, 0.3);
            border: none;
            color: white;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 18px;
            font-weight: bold;
        `;
        closeBtn.onclick = () => banner.remove();
        closeBtn.onmouseover = () => closeBtn.style.background = 'rgba(255, 255, 255, 0.5)';
        closeBtn.onmouseout = () => closeBtn.style.background = 'rgba(255, 255, 255, 0.3)';

        banner.appendChild(warningText);
        banner.appendChild(issuesText);
        banner.appendChild(closeBtn);

        // Add padding to body to prevent content overlap
        document.body.style.paddingTop = '100px';

        // Insert banner
        document.body.insertBefore(banner, document.body.firstChild);

        // Auto-remove after 10 seconds (optional)
        setTimeout(() => {
            if (banner.parentNode) {
                banner.remove();
                document.body.style.paddingTop = '';
            }
        }, 10000);
    }

    // Monitor URL changes (for SPAs)
    let lastUrl = location.href;
    new MutationObserver(() => {
        const url = location.href;
        if (url !== lastUrl) {
            lastUrl = url;
            chrome.runtime.sendMessage({
                action: 'analyzeURL',
                url: url
            }, (result) => {
                if (result && result.isPhishing) {
                    showWarningBanner(result);
                }
            });
        }
    }).observe(document, { subtree: true, childList: true });
})();

