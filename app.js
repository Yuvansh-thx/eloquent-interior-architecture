/**
 * ELOQUENT — Interior Architecture & Spatial Design
 * Master Client-Side Gesture & Dynamic Spatial Orchestrator
 * Pure in-place dynamic walkthrough with zero blank scroll gaps.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ==========================================================================
  // STATE MANAGEMENT
  // ==========================================================================
  const state = {
    currentProgress: 0.0, // Continuous normalized float (0.0 = Entrance, 7.0 = Grand View)
    targetProgress: 0.0,  // Target normalized float
    activeRoom: 0,        // Active room index (0 to 7)
    totalRooms: 7,        // Rooms 1 to 7 plus Room 0 (Entrance)
    isPostTourOpen: false,// Editorial sheet state
    isTourPlaying: false, // Autoplay state
    tourInterval: null,
    audioPlaying: false,  // Web Audio state
    ambiance: 'day',      // 'day', 'dusk', 'night'
    mode: 'interactive',  // 'interactive' (3D Tour) or 'video' (Cinematic Scrubbing)
    hotspotsVisible: true,
    roomNames: [
      'ENTRANCE',
      'THE LIVING SPACE',
      'THE DINING ROOM',
      'THE KITCHEN',
      'PRIMARY SUITE',
      'THE GARDEN ROOM',
      'THE BATH',
      'THE GRAND VIEW'
    ]
  };

  // ==========================================================================
  // DOM REFERENCES
  // ==========================================================================
  const body = document.body;
  const viewports = document.querySelectorAll('.room-viewport');
  const stories = document.querySelectorAll('.room-story');
  const stageViewports = document.getElementById('stageViewports');
  const dynamicStage = document.getElementById('dynamicWalkthroughStage');
  const postTourContainer = document.getElementById('postTourContainer');
  const btnReturnToWalkthrough = document.getElementById('btnReturnToWalkthrough');
  const btnExploreArchive = document.getElementById('btnExploreArchive');

  // Bottom Deck elements
  const currentRoomNum = document.getElementById('currentRoomNum');
  const currentRoomName = document.getElementById('currentRoomName');
  const scrubTimeline = document.getElementById('scrubTimeline');
  const scrubTrackFill = document.getElementById('scrubTrackFill');
  const scrubHandle = document.getElementById('scrubHandle');
  const roomPills = document.querySelectorAll('.room-pill-btn');
  const btnToggleHotspots = document.getElementById('btnToggleHotspots');
  const btnToggleAutoplay = document.getElementById('btnToggleAutoplay');
  const autoplayIcon = document.getElementById('autoplayIcon');
  const autoplayText = document.getElementById('autoplayText');
  const btnDeckFloorplan = document.getElementById('btnDeckFloorplan');

  // HUD Systematic Header elements
  const brandLogo = document.getElementById('brandLogo');
  const btnNavProjects = document.getElementById('btnNavProjects');
  const btnNavStudio = document.getElementById('btnNavStudio');
  const btnNavServices = document.getElementById('btnNavServices');
  const btnNavContact = document.getElementById('btnNavContact');
  const btnHeaderInquire = document.getElementById('btnHeaderInquire');
  const btnCycleAmbiance = document.getElementById('btnCycleAmbiance');
  const ambianceIcon = document.getElementById('ambianceIcon');
  const ambianceLabel = document.getElementById('ambianceLabel');
  const btnToggleSound = document.getElementById('btnToggleSound');
  const soundStatusText = document.getElementById('soundStatusText');
  const btnToggleExpMode = document.getElementById('btnToggleExpMode');
  const modeTag = document.getElementById('modeTag');
  const btnOpenRoomIndex = document.getElementById('btnOpenRoomIndex');
  const walkthroughVideo = document.getElementById('walkthroughVideo');
  const scrollEnterBtn = document.getElementById('scrollEnterBtn');

  // Modal Dialogs
  const modalRoomIndex = document.getElementById('modalRoomIndex');
  const commissionForm = document.getElementById('commissionForm');
  const formFeedback = document.getElementById('formFeedback');

  // ==========================================================================
  // WEB AUDIO SYNTHESIZER (ARCHITECTURAL AMBIENCE & HARMONIC CHIMES)
  // ==========================================================================
  let audioCtx = null;
  let masterGain = null;
  let breezeSource = null;

  function initAudio() {
    if (audioCtx) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);

      // Pink noise architectural breeze buffer
      const bufferSize = audioCtx.sampleRate * 3;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.035;
        b6 = white * 0.115926;
      }

      breezeSource = audioCtx.createBufferSource();
      breezeSource.buffer = noiseBuffer;
      breezeSource.loop = true;

      const breezeFilter = audioCtx.createBiquadFilter();
      breezeFilter.type = 'lowpass';
      breezeFilter.frequency.setValueAtTime(240, audioCtx.currentTime);

      breezeSource.connect(breezeFilter);
      breezeFilter.connect(masterGain);
      breezeSource.start(0);
    } catch (e) {
      console.warn('Web Audio initialized with limitation:', e);
    }
  }

  function toggleAudio() {
    initAudio();
    if (!audioCtx) return;

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    state.audioPlaying = !state.audioPlaying;
    if (state.audioPlaying) {
      masterGain.gain.exponentialRampToValueAtTime(0.2, audioCtx.currentTime + 1.0);
      if (btnToggleSound) btnToggleSound.classList.add('playing');
      if (soundStatusText) soundStatusText.textContent = 'MUTE';
      playRoomTransitionChime(state.activeRoom);
    } else {
      masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.6);
      if (btnToggleSound) btnToggleSound.classList.remove('playing');
      if (soundStatusText) soundStatusText.textContent = 'AUDIO';
    }
  }

  function playRoomTransitionChime(roomIdx) {
    if (!audioCtx || !state.audioPlaying || roomIdx === 0) return;
    try {
      const frequencies = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
      const rootFreq = frequencies[roomIdx % frequencies.length];

      [rootFreq, rootFreq * 1.5, rootFreq * 2].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const noteGain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        noteGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        noteGain.gain.exponentialRampToValueAtTime(0.035 / (i + 1), audioCtx.currentTime + 0.05);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8 + i * 0.3);

        osc.connect(noteGain);
        noteGain.connect(masterGain);

        osc.start(audioCtx.currentTime + i * 0.04);
        osc.stop(audioCtx.currentTime + 2.5);
      });
    } catch (e) {
      // Audio fallback
    }
  }

  if (btnToggleSound) {
    btnToggleSound.addEventListener('click', toggleAudio);
  }

  // ==========================================================================
  // ROOM STATE SYNCHRONIZATION
  // ==========================================================================
  function updateRoomVisuals(newRoomIdx) {
    if (state.activeRoom !== newRoomIdx && newRoomIdx > 0) {
      playRoomTransitionChime(newRoomIdx);
    }
    state.activeRoom = newRoomIdx;

    // Viewport cross-fades
    viewports.forEach(vp => {
      const idx = parseInt(vp.dataset.index, 10);
      vp.classList.toggle('active', idx === newRoomIdx);
    });

    // Stories reveal
    stories.forEach(story => {
      const idx = parseInt(story.dataset.index, 10);
      story.classList.toggle('active', idx === newRoomIdx);
    });

    // Bottom Deck Room Meta
    const displayNum = newRoomIdx === 0 ? '00' : String(newRoomIdx).padStart(2, '0');
    if (currentRoomNum) currentRoomNum.textContent = displayNum;
    if (currentRoomName) currentRoomName.textContent = state.roomNames[newRoomIdx] || 'THE RESIDENCE';

    // Highlight room pills
    roomPills.forEach(pill => {
      const jumpIdx = parseInt(pill.dataset.jump, 10);
      pill.classList.toggle('active', jumpIdx === newRoomIdx);
    });

    // Blueprint Map Active Marker in Modal
    for (let i = 1; i <= state.totalRooms; i++) {
      const marker = document.getElementById(`bpMarker${i}`);
      if (marker) {
        if (i === newRoomIdx) {
          marker.setAttribute('fill', '#4caf50');
          marker.setAttribute('r', '11');
        } else {
          marker.setAttribute('fill', '#fff');
          marker.setAttribute('r', '8');
        }
      }
    }
  }

  // ==========================================================================
  // CONTINUOUS LERP RENDER LOOP (BUTTERY SMOOTH IN-PLACE DYNAMICS)
  // ==========================================================================
  function renderLoop() {
    // Smooth linear interpolation (lerp)
    const diff = state.targetProgress - state.currentProgress;
    if (Math.abs(diff) > 0.0004) {
      state.currentProgress += diff * 0.12;
    } else {
      state.currentProgress = state.targetProgress;
    }

    const p = Math.max(0, Math.min(7.0, state.currentProgress));

    // Determine current room index
    let newRoomIdx = 0;
    if (p < 0.45) {
      newRoomIdx = 0;
    } else {
      newRoomIdx = Math.min(7, Math.floor(p + 0.5));
    }

    if (newRoomIdx !== state.activeRoom) {
      updateRoomVisuals(newRoomIdx);
    }

    // Continuous scrubber update
    const progressRatio = p / 7.0; // 0.0 to 1.0
    const percent = progressRatio * 100;
    if (scrubTrackFill) scrubTrackFill.style.width = `${percent}%`;
    if (scrubHandle) scrubHandle.style.left = `${percent}%`;

    // Continuous video scrubbing in Video Mode
    if (state.mode === 'video' && walkthroughVideo && walkthroughVideo.duration) {
      const targetTime = progressRatio * walkthroughVideo.duration;
      if (Math.abs(walkthroughVideo.currentTime - targetTime) > 0.035) {
        walkthroughVideo.currentTime = targetTime;
      }
    }

    // Subtle 3D breathing camera parallax on active room backdrop
    const activeViewportBg = document.querySelector('.room-viewport.active .viewport-bg');
    if (activeViewportBg) {
      const fractional = Math.abs(p - newRoomIdx);
      const scale = 1.02 + (1 - fractional) * 0.04;
      activeViewportBg.style.transform = `scale(${scale.toFixed(4)})`;
    }

    requestAnimationFrame(renderLoop);
  }

  // Start continuous render loop
  requestAnimationFrame(renderLoop);

  // ==========================================================================
  // IN-PLACE GESTURE & WHEEL ENGINE (ZERO BLANK SCROLL)
  // ==========================================================================

  // Wheel / Trackpad listener
  window.addEventListener('wheel', (e) => {
    // If post-tour editorial sheet is open:
    if (state.isPostTourOpen) {
      // If user is at top of the sheet and scrolls up, return to walkthrough!
      if (postTourContainer.scrollTop <= 0 && e.deltaY < -15) {
        closePostTourSheet();
        state.targetProgress = 7.0;
        state.currentProgress = 7.0;
        e.preventDefault();
      }
      return; // Otherwise, allow native scrolling inside the sheet
    }

    // Dynamic Walkthrough Stage is active:
    // Normalize delta across input devices (trackpad vs traditional wheel)
    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 30;
    else if (e.deltaMode === 2) delta *= 400;

    // Clamp delta per event to ensure steady, luxurious pacing
    const clampedDelta = Math.sign(delta) * Math.min(Math.abs(delta), 100);
    const step = clampedDelta * 0.0035;

    state.targetProgress = Math.max(0, Math.min(7.5, state.targetProgress + step));

    // If scrolling past Room 07 (Grand View), open the editorial studio sheet!
    if (state.targetProgress >= 7.35) {
      openPostTourSheet();
    }

    e.preventDefault();
  }, { passive: false });

  // Touch gesture tracking for mobile / tablets
  let touchStartY = 0;

  window.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (state.isPostTourOpen) {
      if (postTourContainer.scrollTop <= 0 && (e.touches[0].clientY - touchStartY > 45)) {
        closePostTourSheet();
        state.targetProgress = 7.0;
        state.currentProgress = 7.0;
        e.preventDefault();
      }
      return;
    }

    if (e.touches.length === 1) {
      const deltaY = touchStartY - e.touches[0].clientY;
      touchStartY = e.touches[0].clientY;

      state.targetProgress = Math.max(0, Math.min(7.5, state.targetProgress + deltaY * 0.007));

      if (state.targetProgress >= 7.35) {
        openPostTourSheet();
      }
      e.preventDefault();
    }
  }, { passive: false });

  // ==========================================================================
  // EDITORIAL POST-TOUR SHEET CONTROLLER
  // ==========================================================================
  function openPostTourSheet(targetSectionId = null) {
    state.isPostTourOpen = true;
    postTourContainer.classList.add('active');

    if (targetSectionId) {
      const sec = document.getElementById(targetSectionId);
      if (sec) {
        setTimeout(() => {
          sec.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    }
  }

  function closePostTourSheet() {
    state.isPostTourOpen = false;
    postTourContainer.classList.remove('active');
  }

  if (btnReturnToWalkthrough) {
    btnReturnToWalkthrough.addEventListener('click', () => {
      closePostTourSheet();
      state.targetProgress = 7.0;
    });
  }

  if (btnExploreArchive) {
    btnExploreArchive.addEventListener('click', () => {
      openPostTourSheet();
    });
  }

  // ==========================================================================
  // SYSTEMATIC HUD NAVIGATION BUTTONS
  // ==========================================================================
  if (brandLogo) {
    brandLogo.addEventListener('click', (e) => {
      e.preventDefault();
      closePostTourSheet();
      state.targetProgress = 0.0;
    });
  }

  if (btnNavProjects) {
    btnNavProjects.addEventListener('click', () => {
      openPostTourSheet('portfolioSection');
    });
  }

  if (btnNavStudio) {
    btnNavStudio.addEventListener('click', () => {
      openPostTourSheet('studioSection');
    });
  }

  if (btnNavServices) {
    btnNavServices.addEventListener('click', () => {
      openPostTourSheet('servicesSection');
    });
  }

  if (btnNavContact) {
    btnNavContact.addEventListener('click', () => {
      openPostTourSheet('contactSection');
    });
  }

  if (btnHeaderInquire) {
    btnHeaderInquire.addEventListener('click', () => {
      openPostTourSheet('contactSection');
    });
  }

  // "Scroll to Enter" Hero CTA
  if (scrollEnterBtn) {
    scrollEnterBtn.addEventListener('click', (e) => {
      e.preventDefault();
      state.targetProgress = 1.0;
    });
  }

  // ==========================================================================
  // DIRECT ROOM TELEPORTATION CONTROLS
  // ==========================================================================
  // Bottom Deck Room Pills (00 to 07)
  roomPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const jumpIdx = parseInt(pill.dataset.jump, 10);
      closePostTourSheet();
      state.targetProgress = jumpIdx;
    });
  });

  // Footer Jump Buttons
  document.querySelectorAll('.footer-jump-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const jumpIdx = parseInt(btn.dataset.jumpRoom, 10);
      closePostTourSheet();
      state.targetProgress = jumpIdx;
    });
  });

  // Timeline Scrubber Drag & Click
  let isDraggingScrubber = false;

  function updateScrubFromMouse(e) {
    const rect = scrubTimeline.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const ratio = clickX / rect.width;
    closePostTourSheet();
    state.targetProgress = ratio * 7.0;
  }

  scrubTimeline.addEventListener('click', updateScrubFromMouse);
  scrubTimeline.addEventListener('mousedown', (e) => {
    isDraggingScrubber = true;
    updateScrubFromMouse(e);
  });
  window.addEventListener('mousemove', (e) => {
    if (isDraggingScrubber) {
      updateScrubFromMouse(e);
    }
  });
  window.addEventListener('mouseup', () => {
    isDraggingScrubber = false;
  });

  // ==========================================================================
  // ATMOSPHERIC LIGHTING MODES (DAY / DUSK / NIGHT)
  // ==========================================================================
  const ambianceCycle = [
    { mode: 'day', icon: '☼', label: 'DAY' },
    { mode: 'dusk', icon: '◑', label: 'DUSK' },
    { mode: 'night', icon: '●', label: 'NIGHT' }
  ];

  if (btnCycleAmbiance) {
    btnCycleAmbiance.addEventListener('click', () => {
      const currentIdx = ambianceCycle.findIndex(a => a.mode === state.ambiance);
      const nextIdx = (currentIdx + 1) % ambianceCycle.length;
      const nextAmbiance = ambianceCycle[nextIdx];

      state.ambiance = nextAmbiance.mode;
      body.setAttribute('data-ambiance', nextAmbiance.mode);
      ambianceIcon.textContent = nextAmbiance.icon;
      ambianceLabel.textContent = nextAmbiance.label;
    });
  }

  // ==========================================================================
  // EXPERIENCE MODE TOGGLE: 3D TOUR VS VIDEO SCRUBBING
  // ==========================================================================
  if (btnToggleExpMode) {
    btnToggleExpMode.addEventListener('click', () => {
      if (state.mode === 'interactive') {
        state.mode = 'video';
        body.setAttribute('data-mode', 'video');
        if (modeTag) modeTag.textContent = 'VIDEO';
        if (walkthroughVideo) {
          walkthroughVideo.play().catch(() => {});
        }
      } else {
        state.mode = 'interactive';
        body.setAttribute('data-mode', 'interactive');
        if (modeTag) modeTag.textContent = '3D TOUR';
        if (walkthroughVideo) {
          walkthroughVideo.pause();
        }
      }
    });
  }

  // ==========================================================================
  // DETAIL HOTSPOTS SYSTEM
  // ==========================================================================
  btnToggleHotspots.addEventListener('click', () => {
    state.hotspotsVisible = !state.hotspotsVisible;
    btnToggleHotspots.classList.toggle('active', state.hotspotsVisible);
    body.classList.toggle('hide-hotspots', !state.hotspotsVisible);
  });

  let activeHotspotDialog = null;

  function showHotspotCard(pin) {
    if (activeHotspotDialog) {
      activeHotspotDialog.remove();
      activeHotspotDialog = null;
    }

    const title = pin.dataset.title;
    const desc = pin.dataset.desc;
    const spec = pin.dataset.spec;

    const dialog = document.createElement('div');
    dialog.className = 'hotspot-active-dialog';
    dialog.innerHTML = `
      <div class="had-header">
        <span class="had-title">${title}</span>
        <button class="had-close" aria-label="Close details">✕</button>
      </div>
      <p class="had-desc">${desc}</p>
      <div class="had-spec">${spec}</div>
    `;

    document.body.appendChild(dialog);
    activeHotspotDialog = dialog;

    dialog.querySelector('.had-close').addEventListener('click', (e) => {
      e.stopPropagation();
      dialog.remove();
      activeHotspotDialog = null;
    });
  }

  document.querySelectorAll('.hotspot-pin').forEach(pin => {
    pin.addEventListener('click', (e) => {
      e.stopPropagation();
      showHotspotCard(pin);
    });
  });

  document.addEventListener('click', (e) => {
    if (activeHotspotDialog && !activeHotspotDialog.contains(e.target)) {
      activeHotspotDialog.remove();
      activeHotspotDialog = null;
    }
  });

  // ==========================================================================
  // AUTOPLAY CINEMATIC GLIDE TOUR
  // ==========================================================================
  function toggleAutoplay() {
    state.isTourPlaying = !state.isTourPlaying;
    btnToggleAutoplay.classList.toggle('active', state.isTourPlaying);

    if (state.isTourPlaying) {
      autoplayIcon.textContent = '⏸';
      autoplayText.textContent = 'PAUSE';

      state.tourInterval = setInterval(() => {
        let nextRoom = Math.round(state.targetProgress) + 1;
        if (nextRoom > state.totalRooms) {
          nextRoom = 1;
        }
        closePostTourSheet();
        state.targetProgress = nextRoom;
      }, 3500);
    } else {
      autoplayIcon.textContent = '▶';
      autoplayText.textContent = 'TOUR';
      clearInterval(state.tourInterval);
      state.tourInterval = null;
    }
  }

  btnToggleAutoplay.addEventListener('click', toggleAutoplay);

  // ==========================================================================
  // ROOM DIRECTORY & ARCHITECTURAL FLOORPLAN MODAL
  // ==========================================================================
  function openDialog(dlg) {
    if (!dlg) return;
    if (typeof dlg.showModal === 'function') {
      dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
  }

  function closeDialog(dlg) {
    if (!dlg) return;
    if (typeof dlg.close === 'function') {
      dlg.close();
    } else {
      dlg.removeAttribute('open');
    }
  }

  if (btnOpenRoomIndex) {
    btnOpenRoomIndex.addEventListener('click', () => openDialog(modalRoomIndex));
  }
  if (btnDeckFloorplan) {
    btnDeckFloorplan.addEventListener('click', () => openDialog(modalRoomIndex));
  }

  document.querySelectorAll('.dialog-close-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      closeDialog(modalRoomIndex);
    });
  });

  if (modalRoomIndex) {
    modalRoomIndex.addEventListener('click', (e) => {
      if (e.target === modalRoomIndex) {
        closeDialog(modalRoomIndex);
      }
    });
  }

  // Teleport from Matrix Cards & Blueprint SVG
  document.querySelectorAll('[data-jump-room]').forEach(el => {
    el.addEventListener('click', () => {
      const room = parseInt(el.dataset.jumpRoom, 10);
      closeDialog(modalRoomIndex);
      closePostTourSheet();
      state.targetProgress = room;
    });
  });

  document.querySelectorAll('.bp-room').forEach(el => {
    el.addEventListener('click', () => {
      const room = parseInt(el.dataset.room, 10);
      closeDialog(modalRoomIndex);
      closePostTourSheet();
      state.targetProgress = room;
    });
  });

  // ==========================================================================
  // PORTFOLIO FILTERING
  // ==========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ==========================================================================
  // COMMISSION BRIEF FORM HANDLER
  // ==========================================================================
  if (commissionForm) {
    commissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName').value;
      const location = document.getElementById('projectLocation').value;

      formFeedback.className = 'form-feedback success';
      formFeedback.innerHTML = `
        <strong>COMMISSION BRIEF RECEIVED</strong><br>
        Thank you, ${name}. Your spatial inquiry for ${location} has been transmitted to our Principal Atelier. A design director will contact you within 24 hours.
      `;
      commissionForm.reset();
    });
  }

  // ==========================================================================
  // ACCESSIBILITY & KEYBOARD SHORTCUTS
  // ==========================================================================
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

    if (e.key >= '0' && e.key <= '7') {
      closePostTourSheet();
      state.targetProgress = parseInt(e.key, 10);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      if (!state.isPostTourOpen) {
        state.targetProgress = Math.min(7.0, Math.floor(state.targetProgress) + 1);
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      if (!state.isPostTourOpen) {
        state.targetProgress = Math.max(0.0, Math.ceil(state.targetProgress) - 1);
      }
    } else if (e.key.toLowerCase() === 'm') {
      toggleAudio();
    } else if (e.key.toLowerCase() === 'i') {
      if (modalRoomIndex && modalRoomIndex.open) {
        closeDialog(modalRoomIndex);
      } else {
        openDialog(modalRoomIndex);
      }
    } else if (e.key.toLowerCase() === 'h') {
      btnToggleHotspots.click();
    } else if (e.key === ' ') {
      e.preventDefault();
      toggleAutoplay();
    } else if (e.key === 'Escape') {
      if (modalRoomIndex && modalRoomIndex.open) {
        closeDialog(modalRoomIndex);
      }
      if (state.isPostTourOpen) {
        closePostTourSheet();
      }
    }
  });

  // Initialize Default State: Room 00 (Entrance)
  updateRoomVisuals(0);
});
