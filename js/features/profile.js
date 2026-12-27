import { PROFILE_PHOTO_PATHS } from '../config/constants.js';
import { showToast } from '../core/utils.js';

    window.handleProfileImgError = function handleProfileImgError(img) {
      const nextStep = parseInt(img.getAttribute('data-fallback-step') || '0', 10) + 1;
      if (nextStep < PROFILE_PHOTO_PATHS.length) {
        img.setAttribute('data-fallback-step', String(nextStep));
        img.src = encodeURI(PROFILE_PHOTO_PATHS[nextStep]);
      } else {
        img.style.display = 'none';
        const ph = document.getElementById('profilePhotoPlaceholder');
        if (ph) ph.style.display = 'flex';
      }
    };

    export function bindProfileLocalPreview() {
      const input = document.getElementById('profileLocalPreviewInput');
      const img = document.getElementById('profilePhotoImg');
      const ph = document.getElementById('profilePhotoPlaceholder');
      // The image may have failed before this module ran.
      if (img && img.complete && !img.naturalWidth) window.handleProfileImgError(img);
      if (!input || !img) return;
      input.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        img.onerror = null;
        img.src = url;
        img.style.display = 'block';
        if (ph) ph.style.display = 'none';
        showToast('Preview foto aktif (simpan ke folder assets/profile.jpeg untuk Vercel)');
      });
    }
