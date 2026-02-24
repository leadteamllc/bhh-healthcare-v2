// PWA Installation Handler
let deferredPrompt;
let installButton;

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPWA);
} else {
  initPWA();
}

function initPWA() {
  // Create install button
  createInstallButton();

  // Listen for beforeinstallprompt event
  window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    // Stash the event so it can be triggered later
    deferredPrompt = e;
    // Show install button
    showInstallButton();
  });

  // Listen for app installed event
  window.addEventListener('appinstalled', () => {
    console.log('PWA was installed');
    hideInstallButton();
    deferredPrompt = null;
  });

  // Check if already installed
  if (window.matchMedia('(display-mode: standalone)').matches) {
    console.log('App is running in standalone mode');
    hideInstallButton();
  }
}

function createInstallButton() {
  // Create install prompt container
  const installPrompt = document.createElement('div');
  installPrompt.id = 'pwa-install-prompt';
  installPrompt.className = 'fixed bottom-6 right-6 z-50 hidden';
  installPrompt.innerHTML = `
    <div class="bg-white rounded-2xl shadow-2xl p-6 max-w-sm border-2 border-[#4A90E2] animate-slide-up">
      <div class="flex items-start gap-4">
        <div class="flex-shrink-0">
          <svg class="w-12 h-12 text-[#4A90E2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
          </svg>
        </div>
        <div class="flex-1">
          <h3 class="text-lg font-bold text-[#2C3E50] mb-2">Install BHH Healthcare</h3>
          <p class="text-sm text-[#5A6C7D] mb-4">Install our app for quick access to healthcare services anytime, anywhere.</p>
          <div class="flex gap-3">
            <button id="pwa-install-btn" class="flex-1 bg-[#4A90E2] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#357ABD] transition-colors">
              Install
            </button>
            <button id="pwa-dismiss-btn" class="px-4 py-2 text-[#5A6C7D] hover:text-[#2C3E50] transition-colors">
              Later
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(installPrompt);

  // Get button references
  installButton = document.getElementById('pwa-install-btn');
  const dismissButton = document.getElementById('pwa-dismiss-btn');

  // Install button click handler
  installButton.addEventListener('click', async () => {
    if (!deferredPrompt) {
      return;
    }

    // Show the install prompt
    deferredPrompt.prompt();

    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User response to the install prompt: ${outcome}`);

    // Clear the deferredPrompt
    deferredPrompt = null;
    hideInstallButton();
  });

  // Dismiss button click handler
  dismissButton.addEventListener('click', () => {
    hideInstallButton();
    // Store dismissal in localStorage to not show again for 7 days
    localStorage.setItem('pwa-install-dismissed', Date.now().toString());
  });

  // Check if previously dismissed
  const dismissed = localStorage.getItem('pwa-install-dismissed');
  if (dismissed) {
    const dismissedTime = parseInt(dismissed);
    const sevenDays = 7 * 24 * 60 * 60 * 1000;
    if (Date.now() - dismissedTime < sevenDays) {
      return; // Don't show if dismissed within last 7 days
    }
  }
}

function showInstallButton() {
  const prompt = document.getElementById('pwa-install-prompt');
  if (prompt) {
    prompt.classList.remove('hidden');
  }
}

function hideInstallButton() {
  const prompt = document.getElementById('pwa-install-prompt');
  if (prompt) {
    prompt.classList.add('hidden');
  }
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slide-up {
    from {
      transform: translateY(100px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
  .animate-slide-up {
    animation: slide-up 0.5s ease-out;
  }
`;
document.head.appendChild(style);
