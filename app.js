// MDR Torque Calculator - Application Logic

// Senergy-Ai 24V / 48V Brushless DC Motor Roller Database (φ48.6 Standard)
const mdrDatabase = [
    // --- 24V Models ---
    {
        model: "Senergy-Ai 15 (24V / Speed Code 15 / 比 45:1)",
        ratio: 45,
        voltage: 24,
        minRpm: 9.56,
        maxRpm: 95.56,
        ratedTorque: 2.70, // N·m (ECO Mode)
        startTorque: 4.86, // N·m (BOOST Mode)
        description: "24V高トルク・低速用 (3段減速)。重量ワークの搬送や、起動頻度の高い傾斜コンベヤ等に適しています。"
    },
    {
        model: "Senergy-Ai 20 (24V / Speed Code 20 / 比 33:1)",
        ratio: 33,
        voltage: 24,
        minRpm: 13.03,
        maxRpm: 130.30,
        ratedTorque: 1.98,
        startTorque: 3.56,
        description: "24V高トルク・中低速用 (3段減速)。高い搬送力を持ち、重量段ボールやパレット搬送等に適しています。"
    },
    {
        model: "Senergy-Ai 25 (24V / Speed Code 25 / 比 27:1)",
        ratio: 27,
        voltage: 24,
        minRpm: 15.93,
        maxRpm: 159.26,
        ratedTorque: 1.62,
        startTorque: 2.91,
        description: "24V中高トルク用 (3段減速)。中負荷の汎用搬送ラインに適したモデルです。"
    },
    {
        model: "Senergy-Ai 35 (24V / Speed Code 35 / 比 18:1)",
        ratio: 18,
        voltage: 24,
        minRpm: 23.89,
        maxRpm: 238.89,
        ratedTorque: 1.20,
        startTorque: 2.16,
        description: "24V中トルク・中速用 (2段減速)。速度とトルクのバランスに優れ、ピッチ搬送や傾斜など広範に活躍します。"
    },
    {
        model: "Senergy-Ai 45 (24V / Speed Code 45 / 比 15:1)",
        ratio: 15,
        voltage: 24,
        minRpm: 28.67,
        maxRpm: 286.67,
        ratedTorque: 1.00,
        startTorque: 1.80,
        description: "24V標準・中速用 (2段減速)。一般的なコンベヤラインで最も広く選定される汎用モデルです。"
    },
    {
        model: "Senergy-Ai 60 (24V / Speed Code 60 / 比 11:1)",
        ratio: 11,
        voltage: 24,
        minRpm: 39.09,
        maxRpm: 390.91,
        ratedTorque: 0.73,
        startTorque: 1.32,
        description: "24V準高速・軽量搬送用 (2段減速)。仕分けラインなどスピードを要求されるコンベヤに適しています。"
    },
    {
        model: "Senergy-Ai 75 (24V / Speed Code 75 / 比 9:1)",
        ratio: 9,
        voltage: 24,
        minRpm: 47.78,
        maxRpm: 477.78,
        ratedTorque: 0.60,
        startTorque: 1.08,
        description: "24V高速・軽負荷用 (2段減速)。小物ワークの高速仕分けや、スピーディな長距離搬送に適しています。"
    },

    // --- 48V Models (Senergy-Ai48) ---
    {
        model: "Senergy-Ai48 15 (48V / Speed Code 15 / 比 45.00:1)",
        ratio: 45.00,
        voltage: 48,
        minRpm: 12.84,
        maxRpm: 155.56,
        ratedTorque: 2.95,
        startTorque: 8.12,
        description: "48V高トルク・低速用 (118W)。超高起動トルクを持ち、重量ワークの傾斜搬送や起動頻度の極めて高いラインに最適です。"
    },
    {
        model: "Senergy-Ai48 20 (48V / Speed Code 20 / 比 32.94:1)",
        ratio: 32.94,
        voltage: 48,
        minRpm: 17.55,
        maxRpm: 212.51,
        ratedTorque: 2.16,
        startTorque: 5.96,
        description: "48V高トルク・中低速用 (118W)。強力な駆動力で、重荷重パレット搬送や幅広ベルトコンベアの駆動に適しています。"
    },
    {
        model: "Senergy-Ai48 35 (48V / Speed Code 35 / 比 18.30:1)",
        ratio: 18.30,
        voltage: 48,
        minRpm: 31.58,
        maxRpm: 382.51,
        ratedTorque: 1.25,
        startTorque: 3.30,
        description: "48V中トルク用 (118W)。速度範囲が広くトルクとのバランスに優れ、各種ピッチ搬送等で幅広く活躍します。"
    },
    {
        model: "Senergy-Ai48 45 (48V / Speed Code 45 / 比 15.00:1)",
        ratio: 15.00,
        voltage: 48,
        minRpm: 38.53,
        maxRpm: 466.67,
        ratedTorque: 1.02,
        startTorque: 2.71,
        description: "48V標準・高速用 (118W)。中〜軽負荷の高速搬送や、高タクトタイムを要求される搬送ラインに適しています。"
    },
    {
        model: "Senergy-Ai48 60 (48V / Speed Code 60 / 比 10.98:1)",
        ratio: 10.98,
        voltage: 48,
        minRpm: 52.64,
        maxRpm: 637.52,
        ratedTorque: 0.75,
        startTorque: 1.99,
        description: "48V超高速・軽負荷用 (118W)。最速レンジの速度を持ち、高速仕分け（ソーター）や長距離の高速搬送に最適です。"
    }
];


// Gravity constant
const G = 9.80665;

// Dom Elements
const inputs = {
    convLength: document.getElementById('conv-length'),
    convBF: document.getElementById('conv-bf'),
    convIncline: document.getElementById('conv-incline'),
    bedSlider: document.getElementById('bed-slider'),
    bedRoller: document.getElementById('bed-roller'),
    muSlider: document.getElementById('mu-slider'),
    muReturn: document.getElementById('mu-return'),
    beltWeight: document.getElementById('belt-weight'),
    beltThickness: document.getElementById('belt-thickness'),
    workWeight: document.getElementById('work-weight'),
    rollerDia: document.getElementById('roller-dia'),
    idleCount: document.getElementById('idle-count'),
    stretchTension: document.getElementById('stretch-tension'),
    convSpeed: document.getElementById('conv-speed'),
    accTime: document.getElementById('acc-time'),
    safetyFactor: document.getElementById('safety-factor')
};

const valueDisplays = {
    convLength: document.getElementById('conv-length-val'),
    convBF: document.getElementById('conv-bf-val'),
    convIncline: document.getElementById('conv-incline-val'),
    muVal: document.getElementById('mu-val'),
    muReturn: document.getElementById('mu-return-val'),
    beltWeight: document.getElementById('belt-weight-val'),
    beltThickness: document.getElementById('belt-thickness-val'),
    workWeight: document.getElementById('work-weight-val'),
    rollerDia: document.getElementById('roller-dia-val'),
    idleCount: document.getElementById('idle-count-val'),
    stretchTension: document.getElementById('stretch-tension-val'),
    convSpeed: document.getElementById('conv-speed-val'),
    accTime: document.getElementById('acc-time-val'),
    safetyFactor: document.getElementById('safety-factor-val')
};

const results = {
    cardStartTorque: document.getElementById('card-start-torque'),
    cardRunTorque: document.getElementById('card-run-torque'),
    barFric: document.getElementById('bar-fric'),
    barSlope: document.getElementById('bar-slope'),
    barStretch: document.getElementById('bar-stretch'),
    barAcc: document.getElementById('bar-acc'),
    valBarFric: document.getElementById('val-bar-fric'),
    valBarSlope: document.getElementById('val-bar-slope'),
    valBarStretch: document.getElementById('val-bar-stretch'),
    valBarAcc: document.getElementById('val-bar-acc'),
    totalRunTension: document.getElementById('total-run-tension'),
    totalStartTension: document.getElementById('total-start-tension'),
    resBeltMass: document.getElementById('res-belt-mass'),
    resEquivMass: document.getElementById('res-equiv-mass'),
    resPitchDia: document.getElementById('res-pitch-dia'),
    resRunPower: document.getElementById('res-run-power'),
    resAccVal: document.getElementById('res-acc-val'),
    recommendationsList: document.getElementById('recommendations-list'),
    formulaReportText: document.getElementById('formula-report-text')
};

// Auto update defaults when BF changes
function handleBFChange() {
    const bf = parseFloat(inputs.convBF.value);
    
    // Scale belt weight automatically (approx. 1.6 kg/m per 1000mm BF for standard belt)
    const defaultBeltWeight = (bf / 1000) * 1.6;
    inputs.beltWeight.value = defaultBeltWeight.toFixed(2);
    valueDisplays.beltWeight.innerText = defaultBeltWeight.toFixed(2);

    calculate();
}

// Auto update defaults when Bed Type changes
function handleBedTypeChange(e) {
    const isSlider = e.target.value === 'slider';
    const muHint = document.getElementById('mu-hint');
    
    if (isSlider) {
        inputs.muSlider.value = 0.30;
        valueDisplays.muVal.innerText = "0.30";
        inputs.muReturn.value = 0.25;
        valueDisplays.muReturn.innerText = "0.25";
        muHint.innerText = "スライダ板とベルト間の滑り摩擦（標準: 0.25〜0.35）";
        
        // Hide idle rollers in slider bed by default
        inputs.idleCount.value = 0;
        valueDisplays.idleCount.innerText = "0";
    } else {
        // Roller Bed
        inputs.muSlider.value = 0.04;
        valueDisplays.muVal.innerText = "0.04";
        inputs.muReturn.value = 0.04;
        valueDisplays.muReturn.innerText = "0.04";
        muHint.innerText = "ベルトと支持アイドラ間の転がり摩擦係数（標準: 0.03〜0.05）";
        
        // Auto estimate idle roller count based on conveyor length (spacing ~100mm)
        const len = parseFloat(inputs.convLength.value);
        const estimatedIdlers = Math.floor(len * 10);
        inputs.idleCount.value = estimatedIdlers;
        valueDisplays.idleCount.innerText = estimatedIdlers;
    }
    
    calculate();
}

// Core Selection Calculation
function calculate() {
    // 1. Fetch Inputs
    const L = parseFloat(inputs.convLength.value);
    const BF = parseFloat(inputs.convBF.value);
    const thetaDeg = parseFloat(inputs.convIncline.value);
    const theta = thetaDeg * Math.PI / 180; // rad
    
    const isSlider = document.getElementById('bed-slider').checked;
    const mu = parseFloat(inputs.muSlider.value);
    const muReturn = parseFloat(inputs.muReturn.value);
    
    const Wb = parseFloat(inputs.beltWeight.value);
    const t = parseFloat(inputs.beltThickness.value);
    
    const Wp = parseFloat(inputs.workWeight.value);
    const D = parseFloat(inputs.rollerDia.value);
    const N_idle = parseInt(inputs.idleCount.value);
    const Fi = parseFloat(inputs.stretchTension.value);
    
    const v = parseFloat(inputs.convSpeed.value); // m/min
    const ta = parseFloat(inputs.accTime.value); // s
    const SF = parseFloat(inputs.safetyFactor.value);

    // Update simple displays
    valueDisplays.convLength.innerText = L.toFixed(1);
    valueDisplays.convBF.innerText = BF;
    valueDisplays.convIncline.innerText = thetaDeg;
    valueDisplays.muVal.innerText = mu.toFixed(2);
    valueDisplays.muReturn.innerText = muReturn.toFixed(2);
    valueDisplays.beltThickness.innerText = t.toFixed(1);
    valueDisplays.workWeight.innerText = Wp.toFixed(0);
    valueDisplays.rollerDia.innerText = D.toFixed(1);
    valueDisplays.idleCount.innerText = N_idle;
    valueDisplays.stretchTension.innerText = Fi;
    valueDisplays.convSpeed.innerText = v;
    valueDisplays.accTime.innerText = ta.toFixed(2);
    valueDisplays.safetyFactor.innerText = SF.toFixed(1);

    // 2. Calculations
    
    // Belt mass (Loop is length L * 2)
    const Mb_total = Wb * L * 2;
    const Mb_carry = Wb * L;
    const Mb_return = Wb * L;
    
    // Estimate roller weights based on width BF
    const W_idle_each = 0.5 + (BF / 1000) * 1.2; // kg/pc
    const W_mdr = 1.2 + (BF / 1000) * 2.5; // kg
    const W_tail = 0.8 + (BF / 1000) * 1.5; // kg
    const W_idle_total = N_idle * W_idle_each; // kg
    
    // Rotating equivalent mass (inertia translated to linear mass)
    // Dynamic equivalent factor is approx 0.9 for hollow steel shells
    const M_rot_equiv = 0.9 * (W_mdr + W_tail + W_idle_total);
    
    // Total moving equivalent mass
    const M_equiv = Wp + Mb_total + M_rot_equiv;
    
    // TENSIONS (F)
    
    // F_fric (Constant speed running friction)
    // Carrying side friction
    const F_carry_fric = (Wp + Mb_carry) * G * Math.cos(theta) * mu;
    // Return side friction
    const F_return_fric = Mb_return * G * Math.cos(theta) * muReturn;
    // Roller bearings rolling resistance
    const F_roller_bearing = W_idle_total * G * Math.cos(theta) * 0.015;
    
    const F_run_fric = F_carry_fric + F_return_fric + F_roller_bearing;
    
    // F_slope (Slope gravity balance - belt loops balance out, only workpiece contributes)
    const F_slope = Wp * G * Math.sin(theta);
    
    // F_stretch (Radial bearing load from elastic Micro-V belts)
    // Both MDR bearings and Drive pulley bearings are loaded by initial tension Fi.
    // Total bearing torque loss (MDR side + Drive pulley side):
    // T_bearing_stretch = 2 * (2 * Fi * mu_br * r_br) = 4 * Fi * 0.015 * 0.0075
    const T_bearing_stretch = 4 * Fi * 0.015 * 0.0075; // N·m (MDR side bearings + Drive Pulley bearings)
    const r_pitch = (D + t) / 2000; // Pitch radius in meters
    const F_stretch = T_bearing_stretch / r_pitch; // Tangential force equivalent (N)
    
    // F_acc (Inertia force for startup)
    const v_ms = v / 60; // speed in m/s
    const a = v_ms / ta; // acceleration m/s²
    const F_acc = M_equiv * a; // Newton
    
    // Total Tensions on Pulley
    const F_run_total = F_run_fric + F_slope + F_stretch;
    const F_start_total = F_run_total + F_acc;
    
    // TORQUES (T)
    const d_pitch = D + t; // mm
    const ETA_TRANS = 0.96; // Micro-V belt transmission efficiency (96%)
    
    // Torques at Pulley (before transmission losses)
    const T_run_pulley = F_run_total * r_pitch;
    const T_start_pulley = F_start_total * r_pitch;
    
    // Required raw MDR torques (with transmission losses factored in)
    const T_run_raw = T_run_pulley / ETA_TRANS; // N·m
    const T_start_raw = T_start_pulley / ETA_TRANS; // N·m
    
    // Torques with Safety Factor
    const T_run = T_run_raw * SF;
    const T_start = T_start_raw * SF;
    
    // POWER (P)
    // Required mechanical power at MDR (efficiency included)
    const P_run = (F_run_total * v_ms) / ETA_TRANS; // Watts
    const P_start = (F_start_total * v_ms) / ETA_TRANS; // Watts
    
    // 3. Render Dashboard Results
    results.cardRunTorque.innerHTML = `${T_run.toFixed(2)} <small>N·m</small>`;
    results.cardStartTorque.innerHTML = `${T_start.toFixed(2)} <small>N·m</small>`;
    
    // Render chart bars
    // Calculate percentages for bars relative to total start tension
    const maxTension = Math.max(F_start_total, 20); // Prevent divide by zero
    results.barFric.style.width = `${Math.max(0, (F_run_fric / maxTension) * 100)}%`;
    results.barSlope.style.width = `${Math.max(0, (F_slope / maxTension) * 100)}%`;
    results.barStretch.style.width = `${Math.max(0, (F_stretch / maxTension) * 100)}%`;
    results.barAcc.style.width = `${Math.max(0, (F_acc / maxTension) * 100)}%`;
    
    results.valBarFric.innerText = `${F_run_fric.toFixed(1)} N`;
    results.valBarSlope.innerText = `${F_slope.toFixed(1)} N`;
    results.valBarStretch.innerText = `${F_stretch.toFixed(1)} N`;
    results.valBarAcc.innerText = `${F_acc.toFixed(1)} N`;
    
    results.totalRunTension.innerText = `${F_run_total.toFixed(1)} N`;
    results.totalStartTension.innerText = `${F_start_total.toFixed(1)} N`;
    
    // Table entries
    results.resBeltMass.innerText = Mb_total.toFixed(2);
    results.resEquivMass.innerText = M_equiv.toFixed(1);
    results.resPitchDia.innerText = d_pitch.toFixed(1);
    results.resRunPower.innerText = P_run.toFixed(1);
    results.resAccVal.innerText = a.toFixed(2);

    // 4. MDR Model Recommendation matching
    generateRecommendations(v, T_run, T_start, D);

    // 5. Generate Text Report
    generateTextReport(
        L, BF, thetaDeg, isSlider, mu, muReturn, Wb, t, Wp, D, N_idle, Fi, v, ta, SF,
        Mb_total, M_equiv, F_run_fric, F_slope, F_stretch, F_acc, F_run_total, F_start_total,
        T_run_raw, T_start_raw, T_run, T_start, P_run
    );

    // 6. Update Canvas Preview State
    updateCanvasState(L, thetaDeg, isSlider, Wp, D, N_idle, Fi, v, t);
}

function generateRecommendations(speed, tRun, tStart, rollerDia) {
    results.recommendationsList.innerHTML = "";
    
    // Get currently selected motor voltage filter (all, 24, 48)
    const selectedVoltage = document.querySelector('input[name="motor-voltage"]:checked')?.value || 'all';
    
    let matchedAny = false;
    let visibleCount = 0;
    
    mdrDatabase.forEach(item => {
        // Voltage filter check
        if (selectedVoltage !== 'all' && item.voltage !== parseInt(selectedVoltage)) {
            return; // Skip this model
        }
        
        visibleCount++;
        
        // Calculate dynamic speed limits based on model-specific min/max RPM and outer diameter D
        const maxSpeed = (item.maxRpm * Math.PI * rollerDia) / 1000; // m/min
        const minSpeed = (item.minRpm * Math.PI * rollerDia) / 1000; // m/min
        
        // Check if target speed fits inside gear operational speed range
        const speedMatches = speed >= minSpeed && speed <= maxSpeed;
        
        // Check torque capability
        const ratedTorqueMatches = item.ratedTorque >= tRun;
        const startTorqueMatches = item.startTorque >= tStart;
        
        const isBestFit = speedMatches && ratedTorqueMatches && startTorqueMatches;
        
        let statusText = "";
        let statusClass = "";
        
        if (!speedMatches) {
            statusText = `速度範囲外 (対応範囲: ${minSpeed.toFixed(1)}〜${maxSpeed.toFixed(1)} m/min)`;
            statusClass = "danger";
        } else if (!ratedTorqueMatches) {
            statusText = "定格トルク不足";
            statusClass = "danger";
        } else if (!startTorqueMatches) {
            statusText = "起動トルク不足";
            statusClass = "warning";
        } else {
            statusText = "選定条件クリア (適合)";
            statusClass = "ok";
            matchedAny = true;
        }

        const itemEl = document.createElement("div");
        itemEl.className = `rec-item ${isBestFit ? "best-fit" : ""} volt-${item.voltage}`;
        
        itemEl.innerHTML = `
            <div class="rec-item-title">
                <span class="rec-model">${item.model}</span>
                <div class="rec-badges">
                    <span class="voltage-tag tag-${item.voltage}">${item.voltage}V</span>
                    <span class="rec-badge">${isBestFit ? "BEST FIT" : "対応不可"}</span>
                </div>
            </div>
            <div class="rec-item-body">
                <div class="rec-stat">
                    <span class="rec-stat-label">対応速度範囲</span>
                    <span class="rec-stat-val">${minSpeed.toFixed(1)}〜${maxSpeed.toFixed(1)} m/min</span>
                </div>
                <div class="rec-stat">
                    <span class="rec-stat-label">許容定格トルク</span>
                    <span class="rec-stat-val">${item.ratedTorque.toFixed(2)} N·m</span>
                </div>
                <div class="rec-stat">
                    <span class="rec-stat-label">許容起動トルク</span>
                    <span class="rec-stat-val">${item.startTorque.toFixed(2)} N·m</span>
                </div>
                <div class="rec-stat">
                    <span class="rec-stat-label">減速比</span>
                    <span class="rec-stat-val">${item.ratio} : 1</span>
                </div>
            </div>
            <p class="input-hint" style="margin-top: 5px; font-size: 0.72rem;">${item.description}</p>
            <div class="rec-status ${statusClass}">
                <i class="fa-solid ${statusClass === 'ok' ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>
                <span>${statusText}</span>
            </div>
        `;
        
        results.recommendationsList.appendChild(itemEl);
    });

    if (!matchedAny) {
        const warningEl = document.createElement("div");
        warningEl.className = "no-recommendations";
        warningEl.style.borderColor = "var(--accent-danger)";
        warningEl.style.color = "var(--accent-danger)";
        warningEl.innerHTML = `
            <i class="fa-solid fa-triangle-exclamation" style="font-size: 1.5rem; margin-bottom: 8px;"></i>
            <div><strong>選定警告: 条件を満たすMDRギヤモデルが見つかりません。</strong></div>
            <div style="font-size: 0.8rem; margin-top: 5px; opacity: 0.8;">
                必要トルクがMDR単体の能力を超えています。以下の対策を検討してください：<br>
                1. コンベヤの傾斜角(θ)または搬送物重量を減らす。<br>
                2. ローラーベッド構造をローラーベッドにして走行摩擦係数(μ)を小さくする。<br>
                3. アイドラ本数（連動本数）を減らす。<br>
                4. 複数台のMDR（駆動ローラ）を設置し、駆動力を分散させる。
            </div>
        `;
        results.recommendationsList.appendChild(warningEl);
    }
}


function generateTextReport(
    L, BF, thetaDeg, isSlider, mu, muReturn, Wb, t, Wp, D, N_idle, Fi, v, ta, SF,
    Mb_total, M_equiv, F_run_fric, F_slope, F_stretch, F_acc, F_run_total, F_start_total,
    T_run_raw, T_start_raw, T_run, T_start, P_run
) {
    const d_pitch = D + t;
    const r_pitch = d_pitch / 2000;
    const bedTypeStr = isSlider ? "スライダベッド (Slider Bed)" : "ローラーベッド (Roller Bed)";
    const g = 9.80665;
    const theta = thetaDeg * Math.PI / 180;
    const cosTheta = Math.cos(theta).toFixed(5);
    const sinTheta = Math.sin(theta).toFixed(5);
    const v_ms = v / 60;
    const a = v_ms / ta;
    const ETA_TRANS = 0.96;
    
    // Recalculate frictional breakdowns for detailed reports
    const F_carry = (Wp + (Wb * L)) * g * cosTheta * mu;
    const F_return = (Wb * L) * g * cosTheta * muReturn;
    const W_idle_each = 0.5 + (BF / 1000) * 1.2;
    const W_idle_total = N_idle * W_idle_each;
    const F_bearing = W_idle_total * g * cosTheta * 0.015;
    const T_bearing_stretch = 4 * Fi * 0.015 * 0.0075;
    
    // Pulley torques (before Micro-V transmission loss)
    const T_run_pulley = F_run_total * r_pitch;
    const T_start_pulley = F_start_total * r_pitch;

    let text = `======================================================================
  ベルトコンベヤ駆動MDR選定技術計算書（マイクロVベルト間接駆動）
======================================================================
作成日時: ${new Date().toLocaleString('ja-JP')}
コンベヤ型式: MDRマイクロVベルト間接駆動式（ベルト支持アイドラ連動型）
※本構造は、ベルトを支持する駆動アイドラローラーの横にMDR（モーター内蔵ローラー）を
  配置し、マイクロVプーリおよびベルト（伝達効率: 96%）を介して間接駆動する方式です。

【入力設計条件】
・コンベヤ機長 (L)            : ${L.toFixed(2)} m
・フレーム内幅 (BF)          : ${BF} mm
・コンベヤ傾斜角 (θ)          : ${thetaDeg} ° (=${theta.toFixed(4)} rad)
・ベッド支持構造              : ${bedTypeStr}
・搬送部 走行摩擦係数 (μ)      : ${mu.toFixed(2)}
・ベルト厚み (t)              : ${t.toFixed(1)} mm
・ベルト単位質量 (Wb)        : ${Wb.toFixed(2)} kg/m
・最大搬送積載質量 (Wp)      : ${Wp.toFixed(1)} kg
・ローラー外径 (D)            : ${D.toFixed(1)} mm
・連動従動ローラー数 (N)      : ${N_idle} 本 (総従動ローラー自重: ${W_idle_total.toFixed(2)} kg)
・マイクロV初期張力 (Fi)      : ${Fi} N
・コンベヤ速度 (v)            : ${v} m/min (=${v_ms.toFixed(3)} m/s)
・立ち上がり加速時間 (ta)    : ${ta.toFixed(2)} 秒
・設計安全率 (SF)            : ${SF.toFixed(1)} 倍

【中間計算結果】
・ベルト総質量 (Mb_total) = Wb * L * 2
                         = ${Wb.toFixed(2)} * ${L.toFixed(2)} * 2 = ${Mb_total.toFixed(2)} kg
・ローラーピッチ円径 (d_pitch) = D + t = ${D.toFixed(1)} + ${t.toFixed(1)} = ${d_pitch.toFixed(1)} mm (=${r_pitch.toFixed(4)} m)
・加速時加速度 (a) = (v / 60) / ta
                   = (${v} / 60) / ${ta.toFixed(2)} = ${a.toFixed(3)} m/s²
・等価慣性質量 (M_equiv) = Wp + Mb_total + 0.9 * (W_mdr + W_tail + W_idle_total)
                         = ${Wp.toFixed(1)} + ${Mb_total.toFixed(2)} + ${(0.9 * (1.2 + (BF / 1000) * 2.5 + 0.8 + (BF / 1000) * 1.5 + W_idle_total)).toFixed(2)} (ローラー回転慣性換算)
                         = ${M_equiv.toFixed(1)} kg

【必要接線力（テンション F）の計算式および代入計算】
1. 定常走行摩擦力 (F_run_fric) = F_carry + F_return + F_bearing
   ・往路側（搬送面）摩擦抵抗 (F_carry)
     式: (Wp + Wb * L) * G * cos(θ) * μ
     値: (${Wp.toFixed(1)} + ${Wb.toFixed(2)} * ${L.toFixed(2)}) * ${g.toFixed(5)} * ${cosTheta} * ${mu.toFixed(2)}
       = ${F_carry.toFixed(2)} N
   ・帰路側（リターン）摩擦抵抗 (F_return)
     式: (Wb * L) * G * cos(θ) * μ_ret  (スライダ: 0.25, ローラー: 0.04)
     値: (${Wb.toFixed(2)} * ${L.toFixed(2)}) * ${g.toFixed(5)} * ${cosTheta} * ${muReturn.toFixed(2)}
       = ${F_return.toFixed(2)} N
   ・従動アイドラ軸受抵抗 (F_bearing)
     式: W_idle_total * G * cos(θ) * 0.015 (軸受摩擦係数: 0.015)
     値: ${W_idle_total.toFixed(2)} * ${g.toFixed(5)} * ${cosTheta} * 0.015
       = ${F_bearing.toFixed(2)} N
   => F_run_fric = ${F_carry.toFixed(2)} + ${F_return.toFixed(2)} + ${F_bearing.toFixed(2)} = ${F_run_fric.toFixed(2)} N

2. 傾斜重力リフト力 (F_slope)
   式: Wp * G * sin(θ)
   値: ${Wp.toFixed(1)} * ${g.toFixed(5)} * ${sinTheta}
     = ${F_slope.toFixed(2)} N

3. 連動マイクロVベルト初期張力によるベアリング摩擦抗力 (F_stretch)
   式: [4 * Fi * μ_br * r_br] / r_pitch  (μ_br=0.015, r_br=0.0075m, MDR+駆動プーリの2軸分荷重)
   値: [4 * ${Fi} * 0.015 * 0.0075] / ${r_pitch.toFixed(4)}
     = ${T_bearing_stretch.toFixed(4)} N·m / ${r_pitch.toFixed(4)} m
     = ${F_stretch.toFixed(2)} N

----------------------------------------------------------------------
■ 定常時 必要接線力 (F_run) = F_run_fric + F_slope + F_stretch
                            = ${F_run_fric.toFixed(2)} + ${F_slope.toFixed(2)} + ${F_stretch.toFixed(2)}
                            = ${F_run_total.toFixed(2)} N

■ 起動時 必要接線力 (F_start) = F_run + F_acc (加速慣性力)
   ・加速慣性力 (F_acc) = M_equiv * a
     値: ${M_equiv.toFixed(1)} kg * ${a.toFixed(3)} m/s² = ${F_acc.toFixed(2)} N
   => F_start = ${F_run_total.toFixed(2)} + ${F_acc.toFixed(2)} = ${F_start_total.toFixed(2)} N


【必要トルクおよび所要動力の計算式および代入計算】
1. 駆動プーリ（ドラムプーリ）軸での必要トルク (T_pulley)
   ・定常時必要トルク: F_run * r_pitch
     値: ${F_run_total.toFixed(2)} * ${r_pitch.toFixed(4)} = ${T_run_pulley.toFixed(3)} N·m
   ・起動時必要トルク: F_start * r_pitch
     値: ${F_start_total.toFixed(2)} * ${r_pitch.toFixed(4)} = ${T_start_pulley.toFixed(3)} N·m

2. 駆動源（MDR）軸での必要トルク (T_mdr_raw / 効率加味)
   ※伝達効率 (η_trans) = 0.96 (マイクロVベルト駆動効率: 96%)
   ・定常時トルク（理論値） = T_pulley_run / η_trans
     値: ${T_run_pulley.toFixed(3)} / 0.96 = ${T_run_raw.toFixed(3)} N·m
   ・起動時トルク（理論値） = T_pulley_start / η_trans
     値: ${T_start_pulley.toFixed(3)} / 0.96 = ${T_start_raw.toFixed(3)} N·m

----------------------------------------------------------------------
■ 推奨MDR 必要定格トルク (安全率込み) = T_mdr_run_raw * SF
                                     = ${T_run_raw.toFixed(3)} * ${SF.toFixed(1)} = ${T_run.toFixed(3)} N·m

■ 推奨MDR 必要起動トルク (安全率込み) = T_mdr_start_raw * SF
                                     = ${T_start_raw.toFixed(3)} * ${SF.toFixed(1)} = ${T_start.toFixed(3)} N·m

■ 定常運転時 MDR所要機械動力 (P_run) = (F_run * v_ms) / η_trans
                                     = (${F_run_total.toFixed(2)} * ${v_ms.toFixed(3)}) / 0.96
                                     = ${P_run.toFixed(1)} W


【選定ガイダンス】
上記MDR軸でのトルク・速度要件を満たすSenergy-AiシリーズおよびSenergy-Ai48シリーズ
から、適合するモデルをダッシュボードに自動リストアップしています。
======================================================================`;

    results.formulaReportText.value = text;
}

// Copy report to clipboard
function copyReportToClipboard() {
    results.formulaReportText.select();
    document.execCommand('copy');
    
    const copyBtn = document.getElementById('copy-report-btn');
    const originalText = copyBtn.innerHTML;
    copyBtn.innerHTML = `<i class="fa-solid fa-check"></i> コピー完了!`;
    copyBtn.style.backgroundColor = "var(--accent-success)";
    copyBtn.style.color = "black";
    
    setTimeout(() => {
        copyBtn.innerHTML = originalText;
        copyBtn.style.backgroundColor = "";
        copyBtn.style.color = "";
    }, 2000);
}

// Attach event listeners
function init() {
    // Sliders input events
    Object.keys(inputs).forEach(key => {
        const input = inputs[key];
        if (input.type === 'range') {
            input.addEventListener('input', calculate);
        }
    });

    // BF change auto updater
    inputs.convBF.addEventListener('input', handleBFChange);

    // Bed type radio buttons
    inputs.bedSlider.addEventListener('change', handleBedTypeChange);
    inputs.bedRoller.addEventListener('change', handleBedTypeChange);

    // Copy button
    document.getElementById('copy-report-btn').addEventListener('click', copyReportToClipboard);

    // Motor voltage radio buttons
    const voltageRadios = document.querySelectorAll('input[name="motor-voltage"]');
    voltageRadios.forEach(radio => {
        radio.addEventListener('change', calculate);
    });

    // Setup Canvas for interactive preview
    previewState.canvas = document.getElementById('conveyor-canvas');
    if (previewState.canvas) {
        previewState.ctx = previewState.canvas.getContext('2d');
        // Start animation loop
        previewState.animationFrameId = requestAnimationFrame(drawConveyor);
    }

    // Perform initial calculation
    calculate();
}

window.onload = init;

// ==========================================
// CONVEYOR PREVIEW CANVAS SYSTEM (LIVE)
// ==========================================

const previewState = {
    canvas: null,
    ctx: null,
    animationFrameId: null,
    lastTime: 0,
    conveyorOffset: 0,
    
    // Conveyor parameters (updated on calculate)
    L: 3.0,
    thetaDeg: 0,
    isSlider: true,
    Wp: 50.0,
    D: 48.6,
    N_idle: 0,
    Fi: 0,
    v: 30,
    t: 2.0
};

function updateCanvasState(L, thetaDeg, isSlider, Wp, D, N_idle, Fi, v, t) {
    previewState.L = L;
    previewState.thetaDeg = thetaDeg;
    previewState.isSlider = isSlider;
    previewState.Wp = Wp;
    previewState.D = D;
    previewState.N_idle = N_idle;
    previewState.Fi = Fi;
    previewState.v = v;
    previewState.t = t;
    
    const tag = document.getElementById('preview-mode-tag');
    if (tag) {
        tag.innerText = isSlider ? "スライダベッド" : `ローラーベッド (アイドラ:${N_idle}本)`;
    }
}

function drawConveyor(timestamp) {
    if (!previewState.canvas || !previewState.ctx) return;
    
    const canvas = previewState.canvas;
    const ctx = previewState.ctx;
    
    // Handle resize
    const rect = canvas.getBoundingClientRect();
    if (canvas.width !== rect.width || canvas.height !== rect.height) {
        canvas.width = rect.width;
        canvas.height = rect.height;
    }
    
    const width = canvas.width;
    const height = canvas.height;
    
    // Clear with a very subtle gradient for background depth
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, '#09090e');
    bgGrad.addColorStop(1, '#11111b');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);
    
    // Calculate dt for animation
    if (!previewState.lastTime) previewState.lastTime = timestamp;
    const dt = (timestamp - previewState.lastTime) / 1000; // seconds
    previewState.lastTime = timestamp;
    
    // Update offset (m/min to pixel motion per sec)
    // Scale speed to look reasonable
    const speedFactor = 1.6; // multiplier for visualization speed
    const speedVal = previewState.v; // m/min
    if (speedVal > 0) {
        // conveyorOffset moves to loop textures
        previewState.conveyorOffset += (speedVal / 60) * 80 * dt * speedFactor; // pixels
    }
    
    const cx = width / 2;
    const cy = height / 2 + 15; // center Y
    
    // --------------------------------------------------
    // DRAW HORIZONTAL GROUND GRID (Static - Before Rotation)
    // Helps visualize the incline angle relative to horizontal ground
    // --------------------------------------------------
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    // Draw vertical grid
    for (let x = 0; x <= width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
    // Draw horizontal grid
    for (let y = 0; y <= height; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }
    // Ground Baseline
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, cy + 50);
    ctx.lineTo(width - 20, cy + 50);
    ctx.stroke();
    
    // Ground angle reference indicator (only if tilted)
    if (previewState.thetaDeg !== 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.font = '10px "Noto Sans JP", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`水平基準線に対する傾斜: ${previewState.thetaDeg}°`, cx, cy + 63);
    }
    ctx.restore();
    
    // --------------------------------------------------
    // DRAW CONVEYOR (Rotated Coordinate System)
    // --------------------------------------------------
    ctx.save();
    ctx.translate(cx, cy);
    
    // Rotate by incline angle
    // Standard conveyor angle θ: positive is uphill (counter-clockwise rotation)
    const theta = -previewState.thetaDeg * Math.PI / 180;
    ctx.rotate(theta);
    
    // Conveyor layout geometry
    const minL = 0.5;
    const maxL = 15.0;
    const maxSpan = width * 0.72;
    const minSpan = 220;
    
    // Linear interpolation of conveyor length in pixels
    const conveyorWidthPx = minSpan + ((previewState.L - minL) / (maxL - minL)) * (maxSpan - minSpan);
    
    const leftX = -conveyorWidthPx / 2;
    const rightX = conveyorWidthPx / 2;
    const rollerY = -20; // Move conveyor up to fit stand legs
    
    // Roller Outer Diameters in pixels
    const mdrRadiusPx = (previewState.D / 48.6) * 16; // Reference φ48.6 is 16px radius
    const tailRadiusPx = mdrRadiusPx * 0.9; // tail slightly smaller or same
    const mdrX = leftX + mdrRadiusPx * 2 + 10;
    const mdrY = rollerY;
    
    // 1. Draw Stand Legs (Static structure)
    ctx.fillStyle = '#1b1b26';
    // Left Leg
    ctx.fillRect(leftX + 40, rollerY + 10, 10, 60);
    // Right Leg
    ctx.fillRect(rightX - 50, rollerY + 10, 10, 60);
    
    // Stand bases (ground plates)
    ctx.fillStyle = '#2c2c3e';
    ctx.fillRect(leftX + 30, rollerY + 70, 30, 6);
    ctx.fillRect(rightX - 60, rollerY + 70, 30, 6);
    
    // Leg cross bar
    ctx.strokeStyle = '#1b1b26';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(leftX + 45, rollerY + 40);
    ctx.lineTo(rightX - 45, rollerY + 40);
    ctx.stroke();
    
    // 2. Draw Side Frame (C-channel style metal frame)
    const frameHeight = 16;
    const frameGrad = ctx.createLinearGradient(0, rollerY + 5, 0, rollerY + 5 + frameHeight);
    frameGrad.addColorStop(0, '#2d2d3e');
    frameGrad.addColorStop(0.3, '#4e4e66');
    frameGrad.addColorStop(0.7, '#252535');
    frameGrad.addColorStop(1, '#1b1b25');
    
    ctx.fillStyle = frameGrad;
    ctx.fillRect(leftX - 15, rollerY + 5, conveyorWidthPx + 30, frameHeight);
    ctx.strokeStyle = '#151520';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(leftX - 15, rollerY + 5, conveyorWidthPx + 30, frameHeight);
    
    // Frame details (screws/rivets style dots)
    ctx.fillStyle = '#6e6e85';
    for (let x = leftX; x <= rightX; x += 60) {
        ctx.beginPath();
        ctx.arc(x, rollerY + 13, 2, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // 3. Draw Bed Structure (Slider Bed plate or Roller Bed idlers)
    if (previewState.isSlider) {
        // Slider Bed plate (Dark metal bar right under top belt)
        // Starts after the MDR (2nd roller) to keep the drive zone clear
        const sliderStartX = mdrX + mdrRadiusPx;
        const sliderWidth = rightX - tailRadiusPx - sliderStartX;
        ctx.fillStyle = '#3a3a4e';
        ctx.fillRect(sliderStartX, rollerY - mdrRadiusPx, sliderWidth, 4);
        ctx.fillStyle = '#555570';
        ctx.fillRect(sliderStartX, rollerY - mdrRadiusPx, sliderWidth, 1.5);
    } else {
        // Roller Bed - Draw idlers (MDR is 2nd roller from left, remaining are grey idlers)
        const numIdlers = Math.max(1, Math.min(previewState.N_idle, 20)); // cap visualization
        const idlerRadius = mdrRadiusPx * 0.72;
        
        // MDR position (2nd roller)
        // Start idlers to the right of MDR
        const startX = mdrX + mdrRadiusPx + idlerRadius * 1.5;
        const endX = rightX - tailRadiusPx - idlerRadius * 1.5;
        const span = endX - startX;
        
        ctx.fillStyle = '#3a3a50';
        ctx.strokeStyle = '#1e1e2d';
        ctx.lineWidth = 2;
        
        if (numIdlers > 0 && span > 0) {
            for (let i = 0; i < numIdlers; i++) {
                const idlerX = numIdlers === 1 ? startX + span / 2 : startX + (i / (numIdlers - 1)) * span;
                const idlerY = rollerY - idlerRadius + 2;
                
                // Draw idler roller cylinder
                const idlerGrad = ctx.createRadialGradient(idlerX - 2, idlerY - 2, 1, idlerX, idlerY, idlerRadius);
                idlerGrad.addColorStop(0, '#55556b');
                idlerGrad.addColorStop(1, '#252535');
                
                ctx.fillStyle = idlerGrad;
                ctx.beginPath();
                ctx.arc(idlerX, idlerY, idlerRadius, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = '#12121b';
                ctx.lineWidth = 1.5;
                ctx.stroke();
                
                // Shaft center pin
                ctx.fillStyle = '#acacbe';
                ctx.beginPath();
                ctx.arc(idlerX, idlerY, 2.5, 0, Math.PI * 2);
                ctx.fill();
                
                // Rotating line marker (clockwise matching belt movement)
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                const markerAngle = previewState.conveyorOffset / idlerRadius;
                ctx.moveTo(idlerX, idlerY);
                ctx.lineTo(idlerX + Math.cos(markerAngle) * idlerRadius, idlerY + Math.sin(markerAngle) * idlerRadius);
                ctx.stroke();
            }
        }
    }
    
    // 4. Draw Micro-V Belt linking leftmost Drive Pulley (1st roller) and MDR (2nd roller)
    // Both are at center Y = rollerY
    const drivePulleyX = leftX;
    const drivePulleyY = rollerY;
    
    // Draw Micro-V belt as a key mechanical link (always shown to represent layout)
    const mvPulleyRadius = mdrRadiusPx * 0.6; // Micro-V pulley radius (60% of roller outer radius)
    
    // Pulley groove details (drawn on the face of the rollers)
    ctx.strokeStyle = '#2d2d3c';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(drivePulleyX, drivePulleyY, mvPulleyRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(mdrX, mdrY, mvPulleyRadius, 0, Math.PI * 2);
    ctx.stroke();
    
    // Micro-V Belt outer line
    // Belt color is orange-yellow if tensioned (Fi > 0) to represent standard urethane belt, or dark grey
    const beltColor = previewState.Fi > 0 ? '#ff9f0a' : '#4e4e5a';
    const beltDashColor = previewState.Fi > 0 ? '#ffe0b3' : '#6e6e7a';
    
    ctx.strokeStyle = beltColor;
    ctx.lineWidth = 3.0;
    
    // Top span of Micro-V belt
    ctx.beginPath();
    ctx.moveTo(drivePulleyX, drivePulleyY - mvPulleyRadius);
    ctx.lineTo(mdrX, mdrY - mvPulleyRadius);
    ctx.stroke();
    
    // Bottom span of Micro-V belt
    ctx.beginPath();
    ctx.moveTo(mdrX, mdrY + mvPulleyRadius);
    ctx.lineTo(drivePulleyX, drivePulleyY + mvPulleyRadius);
    ctx.stroke();
    
    // Moving texture dashes on Micro-V belt
    ctx.strokeStyle = beltDashColor;
    ctx.lineWidth = 3.0;
    ctx.setLineDash([3, 10]);
    ctx.lineDashOffset = -previewState.conveyorOffset;
    
    // Top span dashes
    ctx.beginPath();
    ctx.moveTo(drivePulleyX, drivePulleyY - mvPulleyRadius);
    ctx.lineTo(mdrX, mdrY - mvPulleyRadius);
    ctx.stroke();
    
    // Bottom span dashes
    ctx.beginPath();
    ctx.moveTo(mdrX, mdrY + mvPulleyRadius);
    ctx.lineTo(drivePulleyX, drivePulleyY + mvPulleyRadius);
    ctx.stroke();
    
    ctx.setLineDash([]); // Reset
    
    // 5. Draw MDR (Red Motorized Drive Roller - Positioned in the roller bed line)
    const rotationAngle = previewState.conveyorOffset / mdrRadiusPx; // clockwise
    
    // MDR red radial gradient (Active red roller)
    const mdrGrad = ctx.createRadialGradient(mdrX - 3, mdrY - 3, 2, mdrX, mdrY, mdrRadiusPx);
    mdrGrad.addColorStop(0, '#ff6b6b'); 
    mdrGrad.addColorStop(0.5, '#e03131');
    mdrGrad.addColorStop(1, '#5c0e10');
    
    ctx.fillStyle = mdrGrad;
    ctx.beginPath();
    ctx.arc(mdrX, mdrY, mdrRadiusPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ff8787';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // MDR End Cap & Shaft
    ctx.fillStyle = '#acacbc';
    ctx.beginPath();
    ctx.arc(mdrX, mdrY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c1c24';
    ctx.beginPath();
    ctx.arc(mdrX, mdrY, 1.5, 0, Math.PI * 2);
    ctx.fill();
    
    // MDR rotation line marker
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(mdrX, mdrY);
    ctx.lineTo(mdrX + Math.cos(rotationAngle) * mdrRadiusPx, mdrY + Math.sin(rotationAngle) * mdrRadiusPx);
    ctx.moveTo(mdrX, mdrY);
    ctx.lineTo(mdrX + Math.cos(rotationAngle + Math.PI) * mdrRadiusPx, mdrY + Math.sin(rotationAngle + Math.PI) * mdrRadiusPx);
    ctx.stroke();
    
    // 5b. Draw Drive Pulley (Left Roller on the conveyor line)
    
    const drivePulleyGrad = ctx.createRadialGradient(drivePulleyX - 2, drivePulleyY - 2, 2, drivePulleyX, drivePulleyY, mdrRadiusPx);
    drivePulleyGrad.addColorStop(0, '#9e9eaf');
    drivePulleyGrad.addColorStop(0.7, '#4e4e5a');
    drivePulleyGrad.addColorStop(1, '#23232a');
    
    ctx.fillStyle = drivePulleyGrad;
    ctx.beginPath();
    ctx.arc(drivePulleyX, drivePulleyY, mdrRadiusPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#acacbc';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    
    // Drive Pulley Shaft
    ctx.fillStyle = '#acacbc';
    ctx.beginPath();
    ctx.arc(drivePulleyX, drivePulleyY, 3, 0, Math.PI * 2);
    ctx.fill();
    
    // Drive Pulley rotation marker
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(drivePulleyX, drivePulleyY);
    ctx.lineTo(drivePulleyX + Math.cos(rotationAngle) * mdrRadiusPx, drivePulleyY + Math.sin(rotationAngle) * mdrRadiusPx);
    ctx.stroke();
    
    // 6. Draw Tail Roller (Right Roller - standard pulley)
    const tailX = rightX;
    const tailY = rollerY;
    const tailRotationAngle = previewState.conveyorOffset / tailRadiusPx; // clockwise
    
    const tailGrad = ctx.createRadialGradient(tailX - 2, tailY - 2, 2, tailX, tailY, tailRadiusPx);
    tailGrad.addColorStop(0, '#9e9eaf');
    tailGrad.addColorStop(0.7, '#4e4e5a');
    tailGrad.addColorStop(1, '#23232a');
    
    ctx.fillStyle = tailGrad;
    ctx.beginPath();
    ctx.arc(tailX, tailY, tailRadiusPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#acacbc';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    
    // Tail Shaft pin
    ctx.fillStyle = '#5e5e6a';
    ctx.beginPath();
    ctx.arc(tailX, tailY, 3, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(tailX + Math.cos(tailRotationAngle) * tailRadiusPx, tailY + Math.sin(tailRotationAngle) * tailRadiusPx);
    ctx.stroke();
    
    // 7. Draw Conveyor Belt Loop
    const beltThickness = Math.max(3, Math.min(10, previewState.t * 1.5));
    
    ctx.strokeStyle = '#0e0e10';
    ctx.lineWidth = beltThickness;
    ctx.beginPath();
    ctx.moveTo(tailX, tailY + tailRadiusPx);
    ctx.lineTo(drivePulleyX, drivePulleyY + mdrRadiusPx);
    ctx.stroke();
    
    ctx.strokeStyle = '#1a1a1f';
    ctx.beginPath();
    ctx.moveTo(drivePulleyX, drivePulleyY - mdrRadiusPx);
    ctx.lineTo(tailX, tailY - tailRadiusPx);
    ctx.stroke();
    
    ctx.strokeStyle = '#15151a';
    ctx.beginPath();
    ctx.arc(tailX, tailY, tailRadiusPx, -Math.PI / 2, Math.PI / 2, false);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(drivePulleyX, drivePulleyY, mdrRadiusPx, Math.PI / 2, -Math.PI / 2, false);
    ctx.stroke();
    
    ctx.strokeStyle = '#2d2d38';
    ctx.lineWidth = beltThickness - 1.5;
    ctx.setLineDash([3, 14]);
    ctx.lineDashOffset = -previewState.conveyorOffset;
    ctx.beginPath();
    ctx.moveTo(drivePulleyX, drivePulleyY - mdrRadiusPx);
    ctx.lineTo(tailX, tailY - tailRadiusPx);
    ctx.stroke();
    
    ctx.strokeStyle = '#181820';
    ctx.lineDashOffset = -previewState.conveyorOffset;
    ctx.beginPath();
    ctx.moveTo(tailX, tailY + tailRadiusPx);
    ctx.lineTo(drivePulleyX, drivePulleyY + mdrRadiusPx);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // 8. Draw Workpiece (Box)
    const boxSize = Math.max(25, Math.min(55, 25 + (previewState.Wp / 250) * 30));
    const beltSpan = tailX - drivePulleyX;
    const boxOffset = previewState.conveyorOffset % (beltSpan + boxSize * 2);
    const boxX = drivePulleyX - boxSize + boxOffset;
    
    if (boxX > drivePulleyX - boxSize / 2 && boxX < tailX + boxSize / 2) {
        const boxY = drivePulleyY - mdrRadiusPx - boxSize - (previewState.t / 2) + 2;
        
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath();
        ctx.ellipse(boxX, drivePulleyY - mdrRadiusPx - 1, boxSize * 0.48, 2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#b07f4e';
        ctx.fillRect(boxX - boxSize / 2, boxY, boxSize, boxSize);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.fillRect(boxX - boxSize / 2, boxY, boxSize / 2, boxSize);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.fillRect(boxX - boxSize / 2, boxY, boxSize, boxSize / 3);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
        ctx.fillRect(boxX - boxSize / 2, boxY + (boxSize * 0.8), boxSize, boxSize * 0.2);
        ctx.strokeStyle = '#7d5028';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(boxX - boxSize / 2, boxY, boxSize, boxSize);
        
        ctx.fillStyle = '#7d5028';
        ctx.fillRect(boxX - boxSize / 2, boxY + boxSize / 2 - 2, boxSize, 4.5);
        ctx.fillStyle = '#613e1f';
        ctx.fillRect(boxX - boxSize / 2, boxY + boxSize / 2 - 1, boxSize, 1.5);
        
        ctx.fillStyle = '#fbfbfc';
        ctx.fillRect(boxX - boxSize/2 + 4, boxY + 5, boxSize/2.8, boxSize/3.5);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 0.5;
        ctx.strokeRect(boxX - boxSize/2 + 4, boxY + 5, boxSize/2.8, boxSize/3.5);
        
        ctx.fillStyle = '#475569';
        ctx.fillRect(boxX - boxSize/2 + 6, boxY + 8, boxSize/4, 1.2);
        ctx.fillRect(boxX - boxSize/2 + 6, boxY + 11, boxSize/5, 1.2);
        ctx.fillRect(boxX - boxSize/2 + 6, boxY + 14, boxSize/6, 1.2);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px "JetBrains Mono", var(--font-mono)';
        ctx.textAlign = 'right';
        ctx.shadowColor = 'rgba(0,0,0,0.8)';
        ctx.shadowBlur = 3;
        ctx.fillText(`${previewState.Wp.toFixed(0)}kg`, boxX + boxSize/2 - 4, boxY + boxSize - 5);
        ctx.shadowBlur = 0;
        ctx.shadowColor = 'transparent';
        
        if (previewState.v > 0) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
            ctx.beginPath();
            ctx.moveTo(boxX - 3, boxY + boxSize / 2 + 10);
            ctx.lineTo(boxX + 2, boxY + boxSize / 2 + 10);
            ctx.lineTo(boxX + 2, boxY + boxSize / 2 + 8);
            ctx.lineTo(boxX + 6, boxY + boxSize / 2 + 11);
            ctx.lineTo(boxX + 2, boxY + boxSize / 2 + 14);
            ctx.lineTo(boxX + 2, boxY + boxSize / 2 + 12);
            ctx.lineTo(boxX - 3, boxY + boxSize / 2 + 12);
            ctx.closePath();
            ctx.fill();
        }
    }
    
    ctx.restore();
    previewState.animationFrameId = requestAnimationFrame(drawConveyor);
}
