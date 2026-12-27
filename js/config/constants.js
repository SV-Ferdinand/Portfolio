    export const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    export const isCoarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

    /* Multi-format profile photo loader */
    export const PROFILE_PHOTO_PATHS = [
      './assets/profile.jpeg',
    ];
