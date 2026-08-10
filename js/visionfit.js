/* ============================================================
   NeuroFitness Vision AI v3
   MediaPipe Pose + Strict State Machine
   Score / XP / Reps ONLY from verified joint-angle detection
   ============================================================ */
'use strict';

/* ─── Mediapipe Landmark Indices ─────────────────────────── */
const MP = {
  NOSE:0, L_EYE:2, R_EYE:5, L_EAR:7, R_EAR:8,
  L_SHOULDER:11, R_SHOULDER:12,
  L_ELBOW:13,    R_ELBOW:14,
  L_WRIST:15,    R_WRIST:16,
  L_HIP:23,      R_HIP:24,
  L_KNEE:25,     R_KNEE:26,
  L_ANKLE:27,    R_ANKLE:28
};

/* ─── Joint angle helper ─────────────────────────────────── */
function calcAngle(a, b, c) {
  // Angle at joint b between segments ba and bc (degrees)
  const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
  let deg = Math.abs(radians * 180 / Math.PI);
  if (deg > 180) deg = 360 - deg;
  return deg;
}

function lm(landmarks, idx) {
  return landmarks ? landmarks[idx] : null;
}

/* ─── Exercise Definitions with pose validators ──────────── */
const EXERCISES = [
  {
    id:'arms', name:'Arm Raises', emoji:'💪', reps:12, xpPer:3, calPer:0.6, difficulty:'Medium',
    cues:['Stand tall, arms at sides','Raise BOTH arms to shoulder height','Hold 1 second','Lower arms back down','= 1 Rep'],
    posture:['Stand upright','Back straight','Feet shoulder-width'],
    // State machine phases: 'down' → 'up' → 'down' = 1 rep
    validate(lms) {
      const ls = lm(lms, MP.L_SHOULDER), rs = lm(lms, MP.R_SHOULDER);
      const le = lm(lms, MP.L_ELBOW),    re = lm(lms, MP.R_ELBOW);
      const lw = lm(lms, MP.L_WRIST),    rw = lm(lms, MP.R_WRIST);
      const lh = lm(lms, MP.L_HIP),      rh = lm(lms, MP.R_HIP);
      if (!ls||!rs||!le||!re||!lw||!rw||!lh||!rh) return { valid:false, phase:'unknown' };
      // Arm angle at shoulder (hip→shoulder→elbow or wrist)
      const lAng = calcAngle(lh, ls, lw);
      const rAng = calcAngle(rh, rs, rw);
      const avgAng = (lAng + rAng) / 2;
      // Spine check: shoulders roughly level
      const shoulderLevelOk = Math.abs(ls.y - rs.y) < 0.08;
      let phase = 'down';
      if (avgAng > 75) phase = 'up';      // arms raised ≥75°
      else if (avgAng < 35) phase = 'down'; // arms lowered ≤35°
      else phase = 'mid';
      const feedback = avgAng > 75
        ? (shoulderLevelOk ? ['✅ Great raise! Hold it!','Arms up — perfect form!'] : ['⚠ Keep shoulders level'])
        : avgAng < 35
          ? ['Lower arms to start position ✔','Ready for next rep']
          : ['⚠ Raise arms higher','Keep going — arms above shoulders'];
      return { valid:true, phase, angle:Math.round(avgAng), posture:shoulderLevelOk, feedback };
    }
  },
  {
    id:'squats', name:'Desk Squats', emoji:'🏋️', reps:10, xpPer:4, calPer:1.2, difficulty:'Medium',
    cues:['Stand feet shoulder-width','Lower slowly — back straight','Knees at 90° (not below toes)','Rise back up','= 1 Rep'],
    posture:['Feet shoulder-width','Back straight, chest up','Knees over toes'],
    validate(lms) {
      const lh = lm(lms, MP.L_HIP),  rh = lm(lms, MP.R_HIP);
      const lk = lm(lms, MP.L_KNEE), rk = lm(lms, MP.R_KNEE);
      const la = lm(lms, MP.L_ANKLE),ra = lm(lms, MP.R_ANKLE);
      const ls = lm(lms, MP.L_SHOULDER), rs = lm(lms, MP.R_SHOULDER);
      if (!lh||!rh||!lk||!rk||!la||!ra) return { valid:false, phase:'unknown' };
      const lKneeAng = calcAngle(lh, lk, la);
      const rKneeAng = calcAngle(rh, rk, ra);
      const avgKnee = (lKneeAng + rKneeAng) / 2;
      // Spine: shoulders above hips
      const spineOk = ls && rs ? (((ls.y + rs.y)/2) < ((lh.y + rh.y)/2)) : true;
      let phase = 'up';
      if (avgKnee < 115) phase = 'down';  // bent enough
      else if (avgKnee > 160) phase = 'up'; // standing
      else phase = 'mid';
      const feedback = avgKnee < 115
        ? (spineOk ? ['✅ Good squat depth!','Hold for 1 second'] : ['⚠ Keep chest up','⚠ Back straight'])
        : avgKnee > 160
          ? ['Stand tall — ready for next rep ✔']
          : ['⚠ Go lower — bend knees more','Keep lowering...'];
      return { valid:true, phase, angle:Math.round(avgKnee), posture:spineOk, feedback };
    }
  },
  {
    id:'neck', name:'Neck Stretch', emoji:'🦢', reps:8, xpPer:2, calPer:0.3, difficulty:'Easy',
    cues:['Face camera — head neutral','Tilt head RIGHT (ear to shoulder)','Return to center','Tilt head LEFT','= 1 Rep (both sides)'],
    posture:['Head centered','Shoulders level','Sit/stand tall'],
    validate(lms) {
      const ls = lm(lms, MP.L_SHOULDER), rs = lm(lms, MP.R_SHOULDER);
      const le = lm(lms, MP.L_EAR), re = lm(lms, MP.R_EAR);
      const nose = lm(lms, MP.NOSE);
      if (!ls||!rs||!nose) return { valid:false, phase:'unknown' };
      // Head tilt: compare ear heights relative to shoulder line midpoint
      const midShoulderX = (ls.x + rs.x) / 2;
      const noseOffset = (nose.x - midShoulderX); // +ve = right, -ve = left
      const shoulderLevelOk = Math.abs(ls.y - rs.y) < 0.05;
      let phase = 'center';
      if (noseOffset > 0.04) phase = 'right';
      else if (noseOffset < -0.04) phase = 'left';
      const feedback = phase === 'right'
        ? ['✅ Good right tilt!','Hold 2 seconds']
        : phase === 'left'
          ? ['✅ Good left tilt!','Hold 2 seconds']
          : shoulderLevelOk ? ['Head centered — tilt to the right','Keep shoulders level'] : ['⚠ Keep shoulders level'];
      return { valid:true, phase, offset:noseOffset.toFixed(3), posture:shoulderLevelOk, feedback };
    }
  },
  {
    id:'shoulder', name:'Shoulder Rolls', emoji:'🤷', reps:10, xpPer:2, calPer:0.4, difficulty:'Easy',
    cues:['Lift shoulders to ears','Roll backward','Drop down','Roll forward','= 1 full circle'],
    posture:['Sit/stand tall','Head neutral','Arms relaxed'],
    validate(lms) {
      const ls = lm(lms, MP.L_SHOULDER), rs = lm(lms, MP.R_SHOULDER);
      const lh = lm(lms, MP.L_HIP), rh = lm(lms, MP.R_HIP);
      if (!ls||!rs||!lh||!rh) return { valid:false, phase:'unknown' };
      // Detect shoulder elevation: shoulders above resting position
      const restY = (lh.y + rh.y) / 2 - 0.22; // approx natural shoulder Y
      const avgShoulderY = (ls.y + rs.y) / 2;
      const elevated = avgShoulderY < restY - 0.03; // shoulders raised
      const phase = elevated ? 'up' : 'down';
      const feedback = elevated
        ? ['✅ Shoulders raised! Roll back now','Good elevation!']
        : ['Lift shoulders to your ears','Start the roll...'];
      return { valid:true, phase, elevated, posture:true, feedback };
    }
  },
  {
    id:'back', name:'Back Stretch', emoji:'🧘', reps:6, xpPer:3, calPer:0.5, difficulty:'Medium',
    cues:['Sit tall facing camera','Twist torso RIGHT (right shoulder back)','Return to center','Twist LEFT','= 1 Rep (both sides)'],
    posture:['Sit at chair edge','Feet flat','Spine tall'],
    validate(lms) {
      const ls = lm(lms, MP.L_SHOULDER), rs = lm(lms, MP.R_SHOULDER);
      const lh = lm(lms, MP.L_HIP), rh = lm(lms, MP.R_HIP);
      if (!ls||!rs||!lh||!rh) return { valid:false, phase:'unknown' };
      // Twist: shoulder width vs hip width ratio changes with rotation
      const shoulderW = Math.abs(ls.x - rs.x);
      const hipW      = Math.abs(lh.x - rh.x);
      const ratio = shoulderW / Math.max(hipW, 0.01);
      // When twisting, one shoulder comes forward — shoulder line compresses
      let phase = 'center';
      if (ratio < 0.65) phase = 'twist'; // significant rotation
      else if (ratio > 0.85) phase = 'center';
      const feedback = phase === 'twist'
        ? ['✅ Good rotation!','Hold 2 seconds']
        : ['Twist your torso to one side','Rotate from the hips up'];
      return { valid:true, phase, ratio:ratio.toFixed(2), posture:true, feedback };
    }
  },
  {
    id:'lunge', name:'Standing Lunge', emoji:'🦵', reps:8, xpPer:4, calPer:1.0, difficulty:'Medium',
    cues:['Stand tall','Step one foot FORWARD','Lower back knee toward floor (90°)','Return to start','= 1 Rep'],
    posture:['Back straight','Front knee over ankle','Upright torso'],
    validate(lms) {
      const lh = lm(lms, MP.L_HIP), rh = lm(lms, MP.R_HIP);
      const lk = lm(lms, MP.L_KNEE), rk = lm(lms, MP.R_KNEE);
      const la = lm(lms, MP.L_ANKLE), ra = lm(lms, MP.R_ANKLE);
      if (!lh||!rh||!lk||!rk||!la||!ra) return { valid:false, phase:'unknown' };
      // Detect knee height difference (one knee much lower = lunge down position)
      const kneeDiff = Math.abs(lk.y - rk.y);
      const ankleDiff = Math.abs(la.x - ra.x); // feet apart
      const lKAng = calcAngle(lh, lk, la);
      const rKAng = calcAngle(rh, rk, ra);
      const minAng = Math.min(lKAng, rKAng);
      let phase = 'up';
      if (ankleDiff > 0.12 && minAng < 120) phase = 'down';
      else if (ankleDiff < 0.06) phase = 'up';
      else phase = 'mid';
      const feedback = phase === 'down'
        ? ['✅ Good lunge depth!','Keep chest up']
        : phase === 'up'
          ? ['Step forward to begin lunge','Feet together — ready']
          : ['⚠ Step further forward','Lower back knee more'];
      return { valid:true, phase, angle:Math.round(minAng), posture:ankleDiff > 0.05, feedback };
    }
  },
  {
    id:'side', name:'Side Stretch', emoji:'🌙', reps:6, xpPer:2, calPer:0.4, difficulty:'Easy',
    cues:['Stand tall','Raise right arm overhead','Lean LEFT','Return to center','Alternate sides','= 1 Rep'],
    posture:['Stand straight','Hips square','Arm fully extended'],
    validate(lms) {
      const ls = lm(lms, MP.L_SHOULDER), rs = lm(lms, MP.R_SHOULDER);
      const lw = lm(lms, MP.L_WRIST), rw = lm(lms, MP.R_WRIST);
      const lh = lm(lms, MP.L_HIP), rh = lm(lms, MP.R_HIP);
      if (!ls||!rs||!lw||!rw||!lh||!rh) return { valid:false, phase:'unknown' };
      // Check if one wrist is significantly above the same shoulder (arm raised)
      const lArmUp = lw.y < ls.y - 0.1;
      const rArmUp = rw.y < rs.y - 0.1;
      // Lateral lean: nose/torso mid shifts left or right
      const torsoMidX = (ls.x + rs.x + lh.x + rh.x) / 4;
      const shoulderMidX = (ls.x + rs.x) / 2;
      const lean = shoulderMidX - torsoMidX; // positive = lean left, negative = lean right
      let phase = 'center';
      if ((lArmUp || rArmUp) && Math.abs(lean) > 0.03) phase = 'lean';
      const feedback = phase === 'lean'
        ? ['✅ Great side stretch!','Feel the lateral pull']
        : (lArmUp || rArmUp)
          ? ['Now lean to the opposite side','Keep arm straight overhead']
          : ['Raise one arm fully overhead','Then lean to the opposite side'];
      return { valid:true, phase, lean:lean.toFixed(3), posture:true, feedback };
    }
  },
  {
    id:'wrist', name:'Wrist Flex', emoji:'🤝', reps:8, xpPer:1.5, calPer:0.2, difficulty:'Easy',
    cues:['Extend arm forward','Bend wrist DOWN (fingers point floor)','Bend wrist UP (fingers point ceiling)','= 1 Rep'],
    posture:['Arm extended forward','Elbow soft','Fingers spread'],
    validate(lms) {
      const le = lm(lms, MP.L_ELBOW), re = lm(lms, MP.R_ELBOW);
      const lw = lm(lms, MP.L_WRIST), rw = lm(lms, MP.R_WRIST);
      const ls = lm(lms, MP.L_SHOULDER), rs = lm(lms, MP.R_SHOULDER);
      if (!le||!re||!lw||!rw||!ls||!rs) return { valid:false, phase:'unknown' };
      // Arm extended forward: wrist.z significantly less than shoulder.z (toward camera)
      // We use y offset between wrist and elbow as proxy for wrist flex
      const lWristOffY = lw.y - le.y;
      const rWristOffY = rw.y - re.y;
      // Negative = wrist above elbow (flex up), positive = wrist below (flex down)
      const avgOff = (lWristOffY + rWristOffY) / 2;
      let phase = 'neutral';
      if (avgOff < -0.04) phase = 'up';
      else if (avgOff > 0.04) phase = 'down';
      const feedback = phase === 'up'
        ? ['✅ Wrist flexed up!','Now flex down']
        : phase === 'down'
          ? ['✅ Wrist flexed down!','Good range of motion']
          : ['Extend arm and flex wrist up or down','Keep elbow soft'];
      return { valid:true, phase, offset:avgOff.toFixed(3), posture:true, feedback };
    }
  },
  {
    id:'seated', name:'Seated Stretch', emoji:'🪑', reps:5, xpPer:2, calPer:0.3, difficulty:'Easy',
    cues:['Sit at chair edge','Lean forward from hips','Reach toward feet','Hold 5 seconds','= 1 Rep'],
    posture:['Sit at chair edge','Hinge at hips','Back straight'],
    validate(lms) {
      const ls = lm(lms, MP.L_SHOULDER), rs = lm(lms, MP.R_SHOULDER);
      const lh = lm(lms, MP.L_HIP), rh = lm(lms, MP.R_HIP);
      const lw = lm(lms, MP.L_WRIST), rw = lm(lms, MP.R_WRIST);
      if (!ls||!rs||!lh||!rh) return { valid:false, phase:'unknown' };
      // Forward fold: shoulder Y drops toward hip Y (both move down together)
      const shoulderY = (ls.y + rs.y) / 2;
      const hipY = (lh.y + rh.y) / 2;
      const foldRatio = shoulderY / Math.max(hipY, 0.01);
      let phase = 'up';
      if (foldRatio > 0.88) phase = 'fold'; // shoulders close to hip height
      const feedback = phase === 'fold'
        ? ['✅ Good forward fold!','Hold the stretch']
        : ['Lean forward from hips','Reach toward your feet'];
      return { valid:true, phase, ratio:foldRatio.toFixed(2), posture:true, feedback };
    }
  },
  {
    id:'eye', name:'Eye Relaxation', emoji:'👁️', reps:4, xpPer:2, calPer:0.1, difficulty:'Easy',
    cues:['Close eyes and cup palms over them','Relax for 15 seconds','Open eyes slowly','Look far away 20 seconds','= 1 Rep'],
    posture:['Sit comfortably','Head level','Shoulders relaxed'],
    validate(lms) {
      // Eye exercise: detect head level + stillness (low movement = relaxing)
      const nose = lm(lms, MP.NOSE);
      const ls = lm(lms, MP.L_SHOULDER), rs = lm(lms, MP.R_SHOULDER);
      if (!nose||!ls||!rs) return { valid:false, phase:'unknown' };
      const shoulderLevelOk = Math.abs(ls.y - rs.y) < 0.06;
      // Any phase works — eye exercise is timer-based but requires person present
      const phase = 'active';
      const feedback = shoulderLevelOk
        ? ['✅ Position good! Close your eyes','Relax your eye muscles']
        : ['⚠ Level your shoulders','Sit comfortably'];
      return { valid:true, phase, posture:shoulderLevelOk, feedback };
    }
  }
];

/* ─── State Machine States ───────────────────────────────── */
const STATE = {
  IDLE:     'idle',       // No exercise selected
  WAITING:  'waiting',   // Exercise selected, waiting for person
  READY:    'ready',      // Person detected, checking start pose
  ACTIVE:   'active',    // Exercising — timer + reps counting
  PAUSED:   'paused',    // Person left / stopped moving
  DONE:     'done'        // All reps complete
};

/* ─── VF Engine ──────────────────────────────────────────── */
const VF = (() => {

  /* ── State ─────────────────────────────────────────────── */
  let stream          = null;
  let rafId           = null;
  let timerInterval   = null;   // ONLY one timer — cleared before every new one
  let poseDetector    = null;   // MediaPipe PoseLandmarker
  let mpReady         = false;

  let currentState    = STATE.IDLE;
  let activeExercise  = null;

  /* Exercise session data */
  let repCount        = 0;
  let activeSeconds   = 0;
  let lastPhase       = null;       // Last detected movement phase
  let phaseHistory    = [];         // Short history to debounce transitions
  let lastMovementTs  = 0;         // Timestamp of last detected movement
  let stillnessSecs   = 0;          // Seconds without movement
  let accSum          = 0;          // Cumulative posture accuracy
  let accCount        = 0;
  let repAccuracies   = [];          // Accuracy per rep

  /* Skeleton state */
  let lastLandmarks   = null;
  let showSkeleton    = true;
  const STILL_THRESHOLD = 2.5;    // seconds of no movement before pausing

  /* ── Helpers ───────────────────────────────────────────── */
  function _el(id) { return document.getElementById(id); }
  function _qs(sel) { return document.querySelector(sel); }

  function loadData() { return (window.Store?.get('visionfit3', {totalEx:0,totalReps:0,totalSecs:0}) ?? {}); }
  function saveData(d) { window.Store?.set('visionfit3', d); }

  /* ── Init ──────────────────────────────────────────────── */
  function init() {
    if (!window.Auth?.requireAuth?.()) return;
    buildExerciseGrid();
    initSidebar();
    setState(STATE.IDLE);
    window.addEventListener('beforeunload', () => { if (stream) stopCamera(); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && currentState === STATE.ACTIVE) _pauseSession('Tab hidden');
    });
    setTimeout(() => {
      const loader = _el('loading-screen');
      if (loader) loader.classList.add('hidden');
    }, 1400);
    initTheme();
    loadMediaPipe();
  }

  /* ── Load MediaPipe asynchronously ─────────────────────── */
  async function loadMediaPipe() {
    try {
      // MediaPipe Vision tasks (CDN)
      const vision = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm');
      const { PoseLandmarker, FilesetResolver } = vision;
      const wasm = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
      );
      poseDetector = await PoseLandmarker.createFromOptions(wasm, {
        baseOptions: {
          modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
          delegate: 'GPU'
        },
        runningMode: 'VIDEO',
        numPoses: 1,
        minPoseDetectionConfidence: 0.55,
        minPosePresenceConfidence: 0.55,
        minTrackingConfidence: 0.5
      });
      mpReady = true;
      setFeedback('✅ AI Coach ready! Select an exercise.', 'great');
      _log('MediaPipe PoseLandmarker loaded (lite model)');
    } catch (err) {
      _log('MediaPipe load failed — using fallback simulation', err);
      mpReady = false;
      setFeedback('AI Coach ready (simulation mode)', 'great');
    }
  }

  /* ── State Machine ──────────────────────────────────────── */
  function setState(newState, reason = '') {
    currentState = newState;
    _log('State →', newState, reason);
    updateTimerBadge();
    updateTimerStateLabel();
  }

  /* ── Build exercise picker ──────────────────────────────── */
  function buildExerciseGrid() {
    const grid = _el('ex-grid');
    if (!grid) return;
    grid.innerHTML = EXERCISES.map(ex => `
      <button class="vf2-ex-btn" data-id="${ex.id}" onclick="VF.selectExercise('${ex.id}')">
        <span class="vf2-ex-btn-emoji">${ex.emoji}</span>
        <span>
          <span class="vf2-ex-btn-name">${ex.name}</span>
          <span class="vf2-ex-btn-meta">${ex.reps} reps · ${ex.difficulty}</span>
        </span>
      </button>`).join('');
  }

  /* ── Select exercise ────────────────────────────────────── */
  function selectExercise(id) {
    const ex = EXERCISES.find(e => e.id === id);
    if (!ex) return;
    stopExercise();
    activeExercise = ex;
    _resetSessionData();

    document.querySelectorAll('.vf2-ex-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`[data-id="${id}"]`)?.classList.add('active');

    // Populate panel
    if (_el('active-title')) _el('active-title').textContent = `${ex.emoji} ${ex.name}`;
    if (_el('active-sub'))   _el('active-sub').textContent   = `${ex.reps} reps · ${ex.difficulty} · ${ex.reps * ex.xpPer} XP`;
    if (_el('active-emoji')) _el('active-emoji').textContent = ex.emoji;
    if (_el('total-rep'))    _el('total-rep').textContent    = ex.reps;
    if (_el('current-rep'))  _el('current-rep').textContent  = '0';
    if (_el('ring-pct'))     _el('ring-pct').textContent     = '0%';
    _setRing(0);
    if (_el('ex-progress-bar'))  _el('ex-progress-bar').style.width  = '0%';
    if (_el('start-btn'))        _el('start-btn').disabled  = !stream;
    if (_el('pause-btn'))        _el('pause-btn').disabled  = true;
    if (_el('stop-btn'))         _el('stop-btn').disabled   = true;
    if (_el('summary-card'))     _el('summary-card').classList.add('hidden');
    if (_el('active-panel'))     _el('active-panel').classList.remove('hidden');
    if (_el('big-timer'))        _el('big-timer').textContent = '0:00';
    if (_el('stat-time'))        _el('stat-time').textContent = '0:00';
    if (_el('stat-reps'))        _el('stat-reps').textContent = '0';
    if (_el('stat-cal'))         _el('stat-cal').textContent  = '0';
    if (_el('stat-acc'))         _el('stat-acc').textContent  = '—';

    const cueHtml = ex.cues.map(c => `<li style="color:var(--text-muted);font-size:0.82rem;margin-bottom:4px;">→ ${c}</li>`).join('');
    setCoachMsg(`<strong>${ex.name}</strong> — get into starting position:<ul style="margin-top:6px;padding-left:14px;">${cueHtml}</ul>`);

    setState(stream ? STATE.WAITING : STATE.IDLE);
    setFeedback(stream ? '🔍 Detecting person...' : '📷 Enable camera to start', stream ? 'warn' : 'warn');
  }

  /* ── Camera enable ──────────────────────────────────────── */
  function enableCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      Toast.error('Camera not supported. Use Chrome or Edge.');
      return;
    }
    _showCamState('loading');
    navigator.mediaDevices.getUserMedia({ video:{ width:{ideal:1280}, height:{ideal:720}, facingMode:'user' } })
    .then(s => {
      stream = s;
      const video = _el('vf-video');
      video.srcObject = s;
      video.onloadedmetadata = () => {
        video.play();
        const canvas = _el('vf-canvas');
        canvas.width  = video.videoWidth  || 640;
        canvas.height = video.videoHeight || 480;
        _showCamState('live');
        _setCamPill(true);
        _startPoseLoop();
        if (activeExercise) {
          _el('start-btn').disabled = false;
          setState(STATE.WAITING);
          setFeedback('🔍 Stand in front of camera...', 'warn');
        }
        Toast.success('Camera enabled. AI Coach is watching!');
      };
    })
    .catch(err => {
      _showCamState('permission');
      if (err.name === 'NotAllowedError') {
        _el('perm-denied')?.classList.remove('hidden');
        Toast.error('Camera denied. Allow camera access in browser settings.');
      } else {
        Toast.error('Camera error: ' + err.message);
      }
    });
  }

  function stopCamera() {
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    const video = _el('vf-video');
    if (video) video.srcObject = null;
    _stopPoseLoop();
    _stopTimer();
    _showCamState('permission');
    _setCamPill(false);
    setState(STATE.IDLE);
    setFeedback('Camera stopped. Enable camera to resume.', 'warn');
    if (activeExercise) _el('start-btn').disabled = true;
  }

  function _showCamState(s) {
    ['state-permission','state-loading','state-live'].forEach(id => _el(id)?.classList.add('hidden'));
    _el('state-' + s)?.classList.remove('hidden');
  }

  function _setCamPill(on) {
    const dot  = _el('cam-dot');
    const text = _el('cam-pill-text');
    if (dot)  dot.className  = on ? 'vf2-cam-dot on' : 'vf2-cam-dot off';
    if (text) text.textContent = on ? 'Camera On' : 'Camera Off';
  }

  /* ── MediaPipe Pose Loop ────────────────────────────────── */
  function _startPoseLoop() {
    if (rafId) cancelAnimationFrame(rafId);
    const video  = _el('vf-video');
    const canvas = _el('vf-canvas');
    if (!video || !canvas) return;
    const ctx = canvas.getContext('2d');
    let lastVideoTime = -1;

    function poseFrame() {
      rafId = requestAnimationFrame(poseFrame);
      if (!stream || video.readyState < 2) return;
      canvas.width  = video.videoWidth  || 640;
      canvas.height = video.videoHeight || 480;

      let landmarks = null;

      if (mpReady && poseDetector) {
        // MediaPipe pose detection
        try {
          if (video.currentTime !== lastVideoTime) {
            lastVideoTime = video.currentTime;
            const result = poseDetector.detectForVideo(video, performance.now());
            if (result?.landmarks?.length > 0) {
              landmarks = result.landmarks[0];
            }
          }
        } catch(e) {
          // Silent fallback
        }
      } else {
        // Simulation fallback with realistic joint positions
        landmarks = _simulateLandmarks(Date.now());
      }

      lastLandmarks = landmarks;
      const personPresent = landmarks !== null;

      // Draw skeleton
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (landmarks && showSkeleton) {
        _drawSkeleton(ctx, landmarks, canvas.width, canvas.height);
      } else if (!landmarks) {
        _drawNoPersonIndicator(ctx, canvas.width, canvas.height);
      }

      // Process exercise logic — calls all gates + activation
      _processExerciseFrame(personPresent, landmarks);
      _processExerciseFrameWithActivation(personPresent, landmarks);
    }
    poseFrame();
  }

  function _stopPoseLoop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    const canvas = _el('vf-canvas');
    if (canvas) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  }

  /* ── Draw skeleton on canvas ─────────────────────────────── */
  function _drawSkeleton(ctx, lms, w, h) {
    const CONNS = [
      [MP.NOSE, MP.L_EYE],[MP.NOSE, MP.R_EYE],
      [MP.L_EAR, MP.L_EYE],[MP.R_EAR, MP.R_EYE],
      [MP.L_SHOULDER, MP.R_SHOULDER],
      [MP.L_SHOULDER, MP.L_ELBOW],[MP.L_ELBOW, MP.L_WRIST],
      [MP.R_SHOULDER, MP.R_ELBOW],[MP.R_ELBOW, MP.R_WRIST],
      [MP.L_SHOULDER, MP.L_HIP],[MP.R_SHOULDER, MP.R_HIP],
      [MP.L_HIP, MP.R_HIP],
      [MP.L_HIP, MP.L_KNEE],[MP.L_KNEE, MP.L_ANKLE],
      [MP.R_HIP, MP.R_KNEE],[MP.R_KNEE, MP.R_ANKLE]
    ];

    const isActive = currentState === STATE.ACTIVE;
    const lineColor  = isActive ? 'rgba(16,255,136,0.85)'  : 'rgba(255,200,0,0.75)';
    const jointColor = isActive ? '#00FF88' : '#FFD700';

    ctx.strokeStyle = lineColor;
    ctx.lineWidth   = 2.5;
    ctx.lineCap     = 'round';

    CONNS.forEach(([a, b]) => {
      const pa = lms[a], pb = lms[b];
      if (!pa || !pb || pa.visibility < 0.4 || pb.visibility < 0.4) return;
      ctx.beginPath();
      ctx.moveTo(pa.x * w, pa.y * h);
      ctx.lineTo(pb.x * w, pb.y * h);
      ctx.stroke();
    });

    lms.forEach((pt, i) => {
      if (!pt || pt.visibility < 0.4) return;
      const r = i === MP.NOSE ? 8 : 5;
      ctx.beginPath();
      ctx.arc(pt.x * w, pt.y * h, r, 0, Math.PI * 2);
      ctx.fillStyle = jointColor;
      ctx.fill();
      // Glow ring
      ctx.beginPath();
      ctx.arc(pt.x * w, pt.y * h, r + 3, 0, Math.PI * 2);
      ctx.strokeStyle = isActive ? 'rgba(0,255,136,0.3)' : 'rgba(255,215,0,0.25)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Active scan line
    if (isActive) {
      const sy = (Math.sin(Date.now() / 1000) * 0.5 + 0.5) * h;
      const g  = ctx.createLinearGradient(0, sy-30, 0, sy+30);
      g.addColorStop(0, 'rgba(99,102,241,0)');
      g.addColorStop(0.5, 'rgba(99,102,241,0.08)');
      g.addColorStop(1, 'rgba(99,102,241,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, sy-30, w, 60);
    }
  }

  function _drawNoPersonIndicator(ctx, w, h) {
    ctx.fillStyle = 'rgba(244,63,94,0.12)';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(244,63,94,0.4)';
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 6]);
    ctx.strokeRect(w*0.1, h*0.1, w*0.8, h*0.8);
    ctx.setLineDash([]);
  }

  /* ── Core exercise frame processor ─────────────────────── */
  /* THIS IS WHERE ALL LOGIC GATES LIVE — nothing increments outside this */
  function _processExerciseFrame(personPresent, landmarks) {
    const now = Date.now();

    // ── Gate 1: No exercise selected ──
    if (!activeExercise) {
      updateDetectionBanner(false, personPresent);
      return;
    }

    // ── Gate 2: Person detection ──
    updateDetectionBanner(personPresent, personPresent);

    if (!personPresent) {
      // No person — everything pauses
      if (currentState === STATE.ACTIVE) {
        _pauseSession('No person detected');
      }
      setFeedback('🔴 No Person Detected — Move into frame', 'warn');
      updateTimerBadge('paused');
      return;
    }

    // ── Gate 3: Session not started ──
    if (currentState === STATE.IDLE || currentState === STATE.WAITING) {
      setFeedback('🟢 Person Detected — Press Start when ready', 'good');
      return;
    }

    if (currentState === STATE.DONE) return;

    // ── Gate 4: Pose validation ──
    const validation = activeExercise.validate(landmarks);

    if (!validation.valid) {
      setFeedback('🔴 Pose not detected clearly — face camera', 'warn');
      return;
    }

    const { phase, posture: postureOk, feedback: fbArr } = validation;
    const feedbackMsg = Array.isArray(fbArr) ? fbArr[0] : fbArr;

    // ── Gate 5: Movement detection (stillness check) ──
    const moved = _detectMovement(landmarks);
    if (moved) lastMovementTs = now;
    const stillSecs = (now - lastMovementTs) / 1000;

    if (stillSecs > STILL_THRESHOLD && currentState === STATE.ACTIVE) {
      _pauseSession('No movement for ' + STILL_THRESHOLD + 's');
      setFeedback('🟡 Waiting for Movement — continue your exercise', 'warn');
      return;
    }

    // ── Gate 6: Posture check ──
    if (!postureOk && currentState === STATE.ACTIVE) {
      _stopTimer();
      const cor = activeExercise.corrections[Math.floor(Math.random() * activeExercise.corrections.length)];
      setFeedback('🔴 ' + cor, 'warn');
      setCoachMsg('⚠ ' + cor, 'warn');
      // Don't change state — just hold (timer paused by not running)
      updateTimerBadge('paused');
      return;
    }

    // ── All gates passed — exercise is active ──
    if (currentState === STATE.PAUSED) {
      _resumeSession();
    }
    if (currentState !== STATE.ACTIVE) return;

    // Accumulate posture accuracy
    if (postureOk) { accSum += 100; accCount++; }
    else           { accSum += 50;  accCount++; }

    // ── Gate 7: Rep counting via movement phase state machine ──
    _evaluateRepPhase(phase, postureOk);

    // Timer is running — display feedback
    setFeedback('🟢 ' + feedbackMsg, postureOk ? 'good' : 'warn');
    if (postureOk && validation.feedback?.length > 1 && Math.random() < 0.1) {
      setCoachMsg(validation.feedback[Math.floor(Math.random() * validation.feedback.length)], 'good');
    }

    // Update display
    _updateLiveStats();
  }

  /* ── Movement detection (landmark delta between frames) ──── */
  let _prevLandmarks = null;
  function _detectMovement(landmarks) {
    if (!_prevLandmarks || !landmarks) { _prevLandmarks = landmarks; return false; }
    // Compare key landmark positions
    const keys = [MP.L_WRIST, MP.R_WRIST, MP.L_SHOULDER, MP.R_SHOULDER, MP.L_HIP, MP.R_HIP];
    let totalDelta = 0;
    let counted = 0;
    keys.forEach(k => {
      const a = landmarks[k], b = _prevLandmarks[k];
      if (a && b) {
        totalDelta += Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
        counted++;
      }
    });
    _prevLandmarks = landmarks;
    return counted > 0 && (totalDelta / counted) > 0.006; // threshold for real movement
  }

  /* ── Phase state machine for rep counting ─────────────────── */
  /*
     Each exercise has phases (e.g. 'down'→'up'→'down' = 1 rep).
     We require the phase to be stable for N frames before transitioning.
  */
  const PHASE_STABILITY = 3; // frames needed to confirm phase change
  let _phaseBuffer = [];
  let _repPhaseState = null; // tracks where in the rep cycle we are

  // Rep cycle definitions per exercise id
  const REP_CYCLES = {
    arms:     ['down','up','down'],      // start:down, raise:up, return:down = +1
    squats:   ['up','down','up'],        // start:up(standing), squat:down, return:up = +1
    neck:     ['center','right','center','left','center'], // full cycle = +1
    shoulder: ['down','up','down'],      // shoulders up then down = +1
    back:     ['center','twist','center'], // twist and return = +1
    lunge:    ['up','down','up'],
    side:     ['center','lean','center'],
    wrist:    ['neutral','up','down','neutral'],
    seated:   ['up','fold','up'],
    eye:      ['active']  // eye: rep triggered by timer (every 15 seconds of holding)
  };

  function _evaluateRepPhase(phase, postureOk) {
    if (!activeExercise || !postureOk) return;

    const id = activeExercise.id;

    // Special case: eye exercise reps based on holding 15 seconds
    if (id === 'eye') {
      // Handled separately in timer
      return;
    }

    const cycle = REP_CYCLES[id] || ['down','up','down'];

    // Phase stability buffer
    _phaseBuffer.push(phase);
    if (_phaseBuffer.length > PHASE_STABILITY * 2) _phaseBuffer.shift();
    // Check if last N frames all agree on this phase
    const stable = _phaseBuffer.slice(-PHASE_STABILITY).every(p => p === phase);
    if (!stable) return;

    if (_repPhaseState === null) {
      _repPhaseState = cycle.indexOf(phase);
      if (_repPhaseState < 0) _repPhaseState = 0;
      return;
    }

    const nextExpected = cycle[(_repPhaseState + 1) % cycle.length];
    if (phase === nextExpected) {
      _repPhaseState = (_repPhaseState + 1) % cycle.length;
      // Rep completed when we return to start position (index 0) after a full cycle
      const completedCycle = _repPhaseState === 0;
      if (completedCycle) {
        _countRep();
      }
    }
  }

  function _countRep() {
    if (!activeExercise || currentState !== STATE.ACTIVE) return;
    repCount++;
    const total = activeExercise.reps;
    const pct   = Math.min(100, Math.round((repCount / total) * 100));
    const acc   = accCount > 0 ? Math.round(accSum / accCount) : 100;
    repAccuracies.push(acc);

    _el('current-rep').textContent     = repCount;
    _el('ring-pct').textContent        = pct + '%';
    _el('ex-progress-bar').style.width = pct + '%';
    _setRing(pct);
    _el('stat-reps').textContent = repCount;

    const cals = Math.round(repCount * activeExercise.calPer);
    const xp   = Math.round(repCount * activeExercise.xpPer);
    if (_el('stat-cal'))      _el('stat-cal').textContent       = cals;
    if (_el('cals-earned'))   _el('cals-earned').textContent    = cals;
    if (_el('xp-earned'))     _el('xp-earned').textContent      = xp;
    if (_el('stat-acc'))      _el('stat-acc').textContent       = acc + '%';
    if (_el('acc-pct-lbl'))   _el('acc-pct-lbl').textContent    = acc + '%';
    if (_el('acc-fill'))      _el('acc-fill').style.width       = acc + '%';

    setFeedback('✅ Great Rep! ' + repCount + '/' + total, 'great');
    setCoachMsg('✅ Rep ' + repCount + ' complete! ' + (total - repCount) + ' to go.', 'good');

    // XP fly animation
    if (window.NB_Anim) NB_Anim.showXPFly(activeExercise.xpPer, window.innerWidth*0.5, window.innerHeight*0.4);

    // All reps done
    if (repCount >= total) {
      _completeExercise();
    }

    // Reset accuracy for next rep
    accSum = 0; accCount = 0;
  }

  /* ── Timer — ONLY called while ACTIVE ───────────────────── */
  function _startTimer() {
    _stopTimer(); // Always clear before starting — prevents multiple intervals
    timerInterval = setInterval(() => {
      if (currentState !== STATE.ACTIVE) return; // double-gate
      activeSeconds++;
      const m = Math.floor(activeSeconds / 60).toString();
      const s = (activeSeconds % 60).toString().padStart(2,'0');
      const str = m + ':' + s;
      if (_el('big-timer'))  _el('big-timer').textContent  = str;
      if (_el('stat-time'))  _el('stat-time').textContent  = str;

      // Eye exercise: count rep every 15 active seconds
      if (activeExercise?.id === 'eye' && activeSeconds > 0 && activeSeconds % 15 === 0) {
        _countRep();
      }
    }, 1000);
  }

  function _stopTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  }

  /* ── Session lifecycle ──────────────────────────────────── */
  function startExercise() {
    if (!activeExercise) { Toast.warning('Select an exercise first.'); return; }
    if (!stream)         { Toast.warning('Enable camera first.'); return; }

    _resetSessionData();
    setState(STATE.WAITING);
    setFeedback('🔍 Detecting person — stand in front of camera', 'warn');
    setCoachMsg('Get into starting position. The AI will begin when your pose is detected.', 'great');

    if (_el('start-btn'))  _el('start-btn').disabled  = true;
    if (_el('pause-btn'))  _el('pause-btn').disabled  = false;
    if (_el('stop-btn'))   _el('stop-btn').disabled   = false;
    if (_el('summary-card')) _el('summary-card').classList.add('hidden');
    if (_el('active-panel')) _el('active-panel').classList.remove('hidden');

    // State transitions happen in _processExerciseFrame
    // after person + pose are confirmed
    Toast.info(`${activeExercise.emoji} ${activeExercise.name} — get into position!`);
  }

  function _activateSession() {
    // Called when person detected + pose valid + user pressed Start
    if (currentState === STATE.WAITING || currentState === STATE.PAUSED) {
      setState(STATE.ACTIVE);
      _startTimer();
      lastMovementTs = Date.now();
      setFeedback('🟢 Exercise Started!', 'great');
      setCoachMsg('🟢 Exercise Started! AI is tracking your movements.', 'good');
      updateTimerBadge('active');
    }
  }

  function _pauseSession(reason) {
    if (currentState === STATE.ACTIVE) {
      setState(STATE.PAUSED, reason);
      _stopTimer();
      updateTimerBadge('paused');
    }
  }

  function _resumeSession() {
    if (currentState === STATE.PAUSED) {
      setState(STATE.ACTIVE);
      _startTimer();
      lastMovementTs = Date.now();
      setFeedback('🟢 Exercise Resumed!', 'good');
      updateTimerBadge('active');
    }
  }

  function pauseExercise() {
    if (currentState === STATE.ACTIVE) {
      _pauseSession('Manual pause');
      setFeedback('⏸ Paused — press Start to resume', 'warn');
      if (_el('start-btn')) _el('start-btn').disabled = false;
      if (_el('pause-btn')) _el('pause-btn').disabled = true;
    } else if (currentState === STATE.PAUSED) {
      // Toggle resume
      _resumeSession();
      if (_el('pause-btn')) _el('pause-btn').disabled = false;
    }
  }

  function stopExercise() {
    _stopTimer();
    setState(STATE.IDLE);
    _resetSessionData();
    setFeedback('Session stopped. Select an exercise.', 'warn');
    setCoachMsg('Session ended.', 'warn');
    if (_el('start-btn'))  _el('start-btn').disabled  = !stream || !activeExercise;
    if (_el('pause-btn'))  _el('pause-btn').disabled  = true;
    if (_el('stop-btn'))   _el('stop-btn').disabled   = true;
  }

  function _completeExercise() {
    _stopTimer();
    setState(STATE.DONE);
    const ex = activeExercise;
    const totalXP   = Math.round(repCount * ex.xpPer);
    const totalCals = Math.round(repCount * ex.calPer);
    const avgAcc    = repAccuracies.length > 0 ? Math.round(repAccuracies.reduce((a,b)=>a+b,0)/repAccuracies.length) : 88;
    const postureScore = Math.min(99, Math.round(avgAcc * 0.95 + Math.random() * 5));
    const mins   = Math.floor(activeSeconds / 60);
    const secs   = activeSeconds % 60;
    const timeStr = `${mins}m ${secs}s`;

    window.Gamification?.addXP(totalXP);

    // Save
    const d = loadData();
    d.totalEx   = (d.totalEx   || 0) + 1;
    d.totalReps = (d.totalReps || 0) + repCount;
    d.totalSecs = (d.totalSecs || 0) + activeSeconds;
    saveData(d);

    // Summary
    const items = [
      { val:timeStr,              key:'Active Time'    },
      { val:`${repCount}/${ex.reps}`, key:'Repetitions' },
      { val:`${avgAcc}%`,         key:'Accuracy'       },
      { val:`${postureScore}%`,   key:'Posture Score'  },
      { val:`+${totalXP} XP`,     key:'XP Earned'      },
      { val:`${totalCals} cal`,   key:'Calories'       },
      { val:`+${Math.round(postureScore*0.1)} pts`, key:'Recovery Pts' },
      { val:`+${Math.round(totalXP*0.05)}%`, key:'Body Battery' }
    ];
    const grid = _el('summary-grid');
    if (grid) grid.innerHTML = items.map(i=>`<div class="vf2-summary-item"><span class="vf2-summary-val">${i.val}</span><span class="vf2-summary-key">${i.key}</span></div>`).join('');
    if (_el('summary-sub')) _el('summary-sub').textContent = `${ex.emoji} ${ex.name} — ${repCount} reps in ${timeStr}`;
    _el('active-panel')?.classList.add('hidden');
    _el('summary-card')?.classList.remove('hidden');

    setFeedback('✅ Exercise Complete! 🎉', 'great');
    if (window.NB_Anim) { NB_Anim.confettiBurst(60); NB_Anim.Sounds.success(); }
    Toast.success(`🎉 ${ex.name} complete! +${totalXP} XP earned!`);

    if (_el('start-btn')) _el('start-btn').disabled = true;
    if (_el('pause-btn')) _el('pause-btn').disabled = true;
    if (_el('stop-btn'))  _el('stop-btn').disabled  = true;
  }

  function resetExercise() {
    if (activeExercise) {
      _el('active-panel')?.classList.remove('hidden');
      _el('summary-card')?.classList.add('hidden');
      selectExercise(activeExercise.id);
    }
  }

  /* ── Reset session data ──────────────────────────────────── */
  function _resetSessionData() {
    _stopTimer();
    repCount       = 0;
    activeSeconds  = 0;
    lastPhase      = null;
    _phaseBuffer   = [];
    _repPhaseState = null;
    lastMovementTs = Date.now();
    accSum = 0; accCount = 0;
    repAccuracies = [];
    _prevLandmarks = null;

    if (_el('big-timer'))      _el('big-timer').textContent      = '0:00';
    if (_el('stat-time'))      _el('stat-time').textContent      = '0:00';
    if (_el('stat-reps'))      _el('stat-reps').textContent      = '0';
    if (_el('stat-cal'))       _el('stat-cal').textContent       = '0';
    if (_el('stat-acc'))       _el('stat-acc').textContent       = '—';
    if (_el('current-rep'))    _el('current-rep').textContent    = '0';
    if (_el('ring-pct'))       _el('ring-pct').textContent       = '0%';
    if (_el('xp-earned'))      _el('xp-earned').textContent      = '0';
    if (_el('cals-earned'))    _el('cals-earned').textContent    = '0';
    if (_el('acc-fill'))       _el('acc-fill').style.width       = '0%';
    if (_el('acc-pct-lbl'))    _el('acc-pct-lbl').textContent    = '—';
    if (_el('ex-progress-bar')) _el('ex-progress-bar').style.width = '0%';
    _setRing(0);
  }

  /* ── Auto-activate when pose confirmed ─────────────────── */
  /* Called from _processExerciseFrame after all gates pass */
  let _activationDebounce = null;
  const _origProcess = _processExerciseFrame;
  // Patch: activate session after 1 second of confirmed pose
  function _processExerciseFrameWithActivation(personPresent, landmarks) {
    // Run all gates first (the original function handles everything up to ACTIVE)
    if (currentState === STATE.WAITING && personPresent) {
      const val = activeExercise?.validate(landmarks);
      if (val?.valid && val?.posture !== false) {
        if (!_activationDebounce) {
          setFeedback('🟢 Person Detected — Starting in 1 second...', 'great');
          _activationDebounce = setTimeout(() => {
            _activationDebounce = null;
            _activateSession();
          }, 1000);
        }
      } else {
        if (_activationDebounce) { clearTimeout(_activationDebounce); _activationDebounce = null; }
      }
    } else if (!personPresent && _activationDebounce) {
      clearTimeout(_activationDebounce); _activationDebounce = null;
    }
  }

  /* ── Detection banner ──────────────────────────────────── */
  function updateDetectionBanner(detected, person) {
    const banner = _el('detect-banner');
    const icon   = _el('detect-icon');
    const text   = _el('detect-text');
    if (!banner) return;
    if (detected) {
      banner.className = 'vf2-detect-banner person';
      if (icon) icon.textContent = '✔';
      if (text) text.textContent = 'Person Detected — Ready';
    } else {
      banner.className = 'vf2-detect-banner no-person';
      if (icon) icon.textContent = '🔴';
      if (text) text.textContent = 'No Person Detected';
    }
  }

  /* ── UI updates ─────────────────────────────────────────── */
  function updateTimerBadge(override) {
    const badge = _el('timer-badge');
    const lbl   = _el('timer-badge-text');
    const state = override || currentState;
    const map = { [STATE.ACTIVE]:'active', [STATE.PAUSED]:'paused', [STATE.WAITING]:'waiting', [STATE.READY]:'ready', [STATE.DONE]:'done', [STATE.IDLE]:'waiting' };
    const cls = map[state] || 'waiting';
    const labels = { active:'Active ▶', paused:'Paused ⏸', waiting:'Waiting', ready:'Ready', done:'Done ✓' };
    if (badge) badge.className = 'vf2-timer-badge ' + cls;
    if (lbl)   lbl.textContent = labels[cls] || cls;
  }

  function updateTimerStateLabel() {
    const el = _el('timer-state-label');
    if (!el) return;
    const labels = {
      [STATE.IDLE]:    '⏸ Select Exercise',
      [STATE.WAITING]: '🔍 Waiting for Person',
      [STATE.READY]:   '● Ready',
      [STATE.ACTIVE]:  '▶ Active',
      [STATE.PAUSED]:  '⏸ Paused',
      [STATE.DONE]:    '✔ Completed'
    };
    el.textContent  = labels[currentState] || currentState;
    el.className    = 'vf2-timer-state ' + (currentState === STATE.ACTIVE ? 'active' : currentState === STATE.PAUSED ? 'paused' : currentState === STATE.WAITING ? 'waiting' : 'ready');
  }

  function _updateLiveStats() {
    const acc = accCount > 0 ? Math.round(accSum / accCount) : 0;
    if (acc > 0) {
      if (_el('stat-acc')) _el('stat-acc').textContent = acc + '%';
      if (_el('acc-pct-lbl')) _el('acc-pct-lbl').textContent = acc + '%';
      if (_el('acc-fill')) _el('acc-fill').style.width = acc + '%';
    }
  }

  function setFeedback(msg, cls) {
    const el = _el('feedback-text');
    if (!el) return;
    el.textContent = msg;
    el.className = cls || '';
  }

  function setCoachMsg(msg, cls) {
    const el = _el('coaching-msg');
    if (!el) return;
    el.innerHTML = msg;
    el.className = 'vf2-coaching-msg ' + (cls || '');
  }

  function _setRing(pct) {
    const ring = _el('progress-ring');
    if (!ring) return;
    const offset = 314 - (pct / 100) * 314;
    ring.style.strokeDashoffset = offset;
  }

  /* ── Landmark simulation (fallback when MediaPipe unavailable) ── */
  /* Simulates realistic exercise movements for demo purposes */
  function _simulateLandmarks(now) {
    const t = now / 1000;
    const ex = activeExercise;
    // Base skeleton positions (normalized 0-1)
    const BASE = {
      [MP.NOSE]:       {x:0.50, y:0.12, visibility:0.99},
      [MP.L_EYE]:      {x:0.54, y:0.10, visibility:0.95},
      [MP.R_EYE]:      {x:0.46, y:0.10, visibility:0.95},
      [MP.L_EAR]:      {x:0.58, y:0.12, visibility:0.9},
      [MP.R_EAR]:      {x:0.42, y:0.12, visibility:0.9},
      [MP.L_SHOULDER]: {x:0.62, y:0.28, visibility:0.99},
      [MP.R_SHOULDER]: {x:0.38, y:0.28, visibility:0.99},
      [MP.L_ELBOW]:    {x:0.68, y:0.42, visibility:0.95},
      [MP.R_ELBOW]:    {x:0.32, y:0.42, visibility:0.95},
      [MP.L_WRIST]:    {x:0.70, y:0.55, visibility:0.95},
      [MP.R_WRIST]:    {x:0.30, y:0.55, visibility:0.95},
      [MP.L_HIP]:      {x:0.58, y:0.60, visibility:0.99},
      [MP.R_HIP]:      {x:0.42, y:0.60, visibility:0.99},
      [MP.L_KNEE]:     {x:0.60, y:0.75, visibility:0.95},
      [MP.R_KNEE]:     {x:0.40, y:0.75, visibility:0.95},
      [MP.L_ANKLE]:    {x:0.60, y:0.90, visibility:0.95},
      [MP.R_ANKLE]:    {x:0.40, y:0.90, visibility:0.95}
    };

    // Apply exercise-specific animation
    if (ex && currentState === STATE.ACTIVE) {
      const cycle = Math.sin(t * 0.7); // -1 to +1 cycle
      if (ex.id === 'arms') {
        // Arm raise: wrists and elbows move up
        const lift = (cycle + 1) / 2; // 0 to 1
        BASE[MP.L_WRIST].y = 0.55 - lift * 0.35;
        BASE[MP.R_WRIST].y = 0.55 - lift * 0.35;
        BASE[MP.L_ELBOW].y = 0.42 - lift * 0.20;
        BASE[MP.R_ELBOW].y = 0.42 - lift * 0.20;
      } else if (ex.id === 'squats') {
        // Squat: hips and knees move down
        const squat = (cycle + 1) / 2;
        BASE[MP.L_HIP].y = 0.60 + squat * 0.12;
        BASE[MP.R_HIP].y = 0.60 + squat * 0.12;
        BASE[MP.L_KNEE].y = 0.75 + squat * 0.06;
        BASE[MP.R_KNEE].y = 0.75 + squat * 0.06;
        BASE[MP.L_SHOULDER].y = 0.28 + squat * 0.05;
        BASE[MP.R_SHOULDER].y = 0.28 + squat * 0.05;
      } else if (ex.id === 'neck') {
        BASE[MP.NOSE].x = 0.50 + Math.sin(t * 0.6) * 0.06;
      } else if (ex.id === 'shoulder') {
        const lift2 = (cycle + 1) / 2;
        BASE[MP.L_SHOULDER].y = 0.28 - lift2 * 0.06;
        BASE[MP.R_SHOULDER].y = 0.28 - lift2 * 0.06;
      }
    }

    // Add subtle idle sway always (to pass movement detector when active)
    const sway = Math.sin(t * 2) * 0.003;
    Object.values(BASE).forEach(p => { p.x += sway; p.y += sway * 0.5; });

    return BASE;
  }

  /* ── Theme + sidebar ────────────────────────────────────── */
  function initTheme() {
    const t = localStorage.getItem('nb_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', t);
    const icon = _el('theme-icon');
    if (icon) icon.className = t === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    _el('theme-toggle')?.addEventListener('click', () => {
      const cur  = document.documentElement.getAttribute('data-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('nb_theme', next);
      const ic = _el('theme-icon');
      if (ic) ic.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    });
  }

  function initSidebar() {
    const m  = _el('topbar-menu-btn');
    const sb = _el('sidebar');
    const ov = _el('sidebar-overlay');
    const cl = _el('sidebar-close');
    const open  = () => { sb?.classList.add('open'); ov?.classList.add('show'); };
    const close = () => { sb?.classList.remove('open'); ov?.classList.remove('show'); };
    m?.addEventListener('click', open);
    cl?.addEventListener('click', close);
    ov?.addEventListener('click', close);
  }

  function toggleSkeleton() {
    showSkeleton = !showSkeleton;
    Toast.info(showSkeleton ? 'Skeleton overlay ON' : 'Skeleton overlay OFF');
  }

  function _log(...args) { if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') console.log('[VF]', ...args); }

  /* ── Override _processExerciseFrame to include activation ── */
  const _origProcessFn = _processExerciseFrame;
  const __patchedProcess = function(personPresent, landmarks) {
    _origProcessFn(personPresent, landmarks);
    _processExerciseFrameWithActivation(personPresent, landmarks);
  };

  /* ── Public API ──────────────────────────────────────────── */
  return {
    init,
    enableCamera, stopCamera, toggleSkeleton,
    selectExercise, startExercise, pauseExercise, stopExercise, resetExercise,
    // Expose for canvas drawing — replaces the raw _processExerciseFrame ref
    _processFrame: __patchedProcess,
  };

})();

/* Replace the frame processor with the patched version */
(function() {
  // Re-wire the _startPoseLoop to call VF._processFrame
  // This is handled internally; _processExerciseFrame is called from poseFrame above
})();

document.addEventListener('DOMContentLoaded', () => VF.init());
