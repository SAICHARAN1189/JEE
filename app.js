// JEE MAIN PREPARATION TRACKER STATE MANAGEMENT
const SUBJECTS = {
    physics: 'Physics',
    chemistry: 'Chemistry',
    maths: 'Mathematics'
};

// Chapter Database (Class 11 & Class 12)
// Weightage is represented as typical avg number of questions in JEE Main
const CHAPTERS_DB = [
    // PHYSICS - CLASS 11
    { id: 'p_units', subject: 'physics', year: 11, name: 'Units, Dimensions & Errors', questions: 1 },
    { id: 'p_kinematics', subject: 'physics', year: 11, name: 'Kinematics (Motion in 1D & 2D)', questions: 2 },
    { id: 'p_laws_motion', subject: 'physics', year: 11, name: 'Laws of Motion & Friction', questions: 1 },
    { id: 'p_wep', subject: 'physics', year: 11, name: 'Work, Energy & Power', questions: 1 },
    { id: 'p_rotational', subject: 'physics', year: 11, name: 'Rotational Motion & Centre of Mass', questions: 2 },
    { id: 'p_gravitation', subject: 'physics', year: 11, name: 'Gravitation', questions: 1 },
    { id: 'p_solids_liquids', subject: 'physics', year: 11, name: 'Properties of Solids & Fluids', questions: 2 },
    { id: 'p_thermo', subject: 'physics', year: 11, name: 'Thermodynamics & Heat Transfer', questions: 2 },
    { id: 'p_ktg', subject: 'physics', year: 11, name: 'Kinetic Theory of Gases', questions: 1 },
    { id: 'p_waves_shm', subject: 'physics', year: 11, name: 'Oscillations & Waves (SHM)', questions: 2 },

    // PHYSICS - CLASS 12
    { id: 'p_electrostatics', subject: 'physics', year: 12, name: 'Electrostatics & Capacitance', questions: 2 },
    { id: 'p_current_elec', subject: 'physics', year: 12, name: 'Current Electricity', questions: 2 },
    { id: 'p_magnetism', subject: 'physics', year: 12, name: 'Magnetic Effects of Current & Magnetism', questions: 2 },
    { id: 'p_emi_ac', subject: 'physics', year: 12, name: 'Electromagnetic Induction & AC', questions: 2 },
    { id: 'p_em_waves', subject: 'physics', year: 12, name: 'Electromagnetic Waves', questions: 1 },
    { id: 'p_optics', subject: 'physics', year: 12, name: 'Optics (Ray & Wave Optics)', questions: 3 },
    { id: 'p_dual_nature', subject: 'physics', year: 12, name: 'Dual Nature of Matter & Radiation', questions: 1 },
    { id: 'p_atoms_nuclei', subject: 'physics', year: 12, name: 'Atoms & Nuclei (Modern Physics)', questions: 2 },
    { id: 'p_semiconductors', subject: 'physics', year: 12, name: 'Semiconductors & Electronic Devices', questions: 1 },
    { id: 'p_experimental', subject: 'physics', year: 12, name: 'Experimental Skills & Practicals', questions: 1 },

    // CHEMISTRY - CLASS 11
    { id: 'c_basic_concepts', subject: 'chemistry', year: 11, name: 'Some Basic Concepts (Mole Concept)', questions: 1 },
    { id: 'c_atom_structure', subject: 'chemistry', year: 11, name: 'Structure of Atom', questions: 2 },
    { id: 'c_periodicity', subject: 'chemistry', year: 11, name: 'Classification of Elements & Periodicity', questions: 1 },
    { id: 'c_bonding', subject: 'chemistry', year: 11, name: 'Chemical Bonding & Molecular Structure', questions: 2 },
    { id: 'c_thermo', subject: 'chemistry', year: 11, name: 'Chemical Thermodynamics', questions: 2 },
    { id: 'c_equilibrium', subject: 'chemistry', year: 11, name: 'Equilibrium (Chemical & Ionic)', questions: 2 },
    { id: 'c_redox', subject: 'chemistry', year: 11, name: 'Redox Reactions', questions: 1 },
    { id: 'c_goc', subject: 'chemistry', year: 11, name: 'General Organic Chemistry (GOC)', questions: 2 },
    { id: 'c_hydrocarbons', subject: 'chemistry', year: 11, name: 'Hydrocarbons', questions: 2 },

    // CHEMISTRY - CLASS 12
    { id: 'c_solutions', subject: 'chemistry', year: 12, name: 'Solutions', questions: 1 },
    { id: 'c_electrochem', subject: 'chemistry', year: 12, name: 'Electrochemistry', questions: 2 },
    { id: 'c_kinetics', subject: 'chemistry', year: 12, name: 'Chemical Kinetics', questions: 1 },
    { id: 'c_df_block', subject: 'chemistry', year: 12, name: 'd- and f-Block Elements', questions: 2 },
    { id: 'c_coordination', subject: 'chemistry', year: 12, name: 'Coordination Compounds', questions: 2 },
    { id: 'c_haloalkanes', subject: 'chemistry', year: 12, name: 'Haloalkanes & Haloarenes', questions: 1 },
    { id: 'c_alcohols_phenols', subject: 'chemistry', year: 12, name: 'Alcohols, Phenols & Ethers', questions: 2 },
    { id: 'c_carbonyl', subject: 'chemistry', year: 12, name: 'Aldehydes, Ketones & Carboxylic Acids', questions: 2 },
    { id: 'c_nitrogen', subject: 'chemistry', year: 12, name: 'Amines (Organic Compounds with Nitrogen)', questions: 1 },
    { id: 'c_biomolecules', subject: 'chemistry', year: 12, name: 'Biomolecules', questions: 1 },
    { id: 'c_purification', subject: 'chemistry', year: 12, name: 'Purification & Characterisation', questions: 1 },

    // MATHEMATICS - CLASS 11
    { id: 'm_sets_relations', subject: 'maths', year: 11, name: 'Sets, Relations & Functions (11th)', questions: 1 },
    { id: 'm_complex_quadratic', subject: 'maths', year: 11, name: 'Complex Numbers & Quadratic Eqns', questions: 2 },
    { id: 'm_pnc', subject: 'maths', year: 11, name: 'Permutations & Combinations', questions: 1 },
    { id: 'm_sequences', subject: 'maths', year: 11, name: 'Sequences & Series', questions: 2 },
    { id: 'm_trig', subject: 'maths', year: 11, name: 'Trigonometric Functions & Equations', questions: 1 },
    { id: 'm_straight_lines', subject: 'maths', year: 11, name: 'Straight Lines', questions: 1 },
    { id: 'm_circles', subject: 'maths', year: 11, name: 'Circles', questions: 1 },
    { id: 'm_conics', subject: 'maths', year: 11, name: 'Conic Sections (Parabola/Ellipse/Hyperbola)', questions: 2 },
    { id: 'm_limits_derivatives', subject: 'maths', year: 11, name: 'Limits & Derivatives (11th)', questions: 1 },
    { id: 'm_statistics', subject: 'maths', year: 11, name: 'Statistics', questions: 1 },
    { id: 'm_probability_11', subject: 'maths', year: 11, name: 'Probability (11th Basics)', questions: 1 },
    { id: 'm_vectors_11', subject: 'maths', year: 11, name: 'Vector Algebra (11th Basics)', questions: 1 },

    // MATHEMATICS - CLASS 12
    { id: 'm_matrices', subject: 'maths', year: 12, name: 'Matrices & Determinants', questions: 2 },
    { id: 'm_continuity', subject: 'maths', year: 12, name: 'Continuity & Differentiability', questions: 1 },
    { id: 'm_derivatives_app', subject: 'maths', year: 12, name: 'Applications of Derivatives', questions: 2 },
    { id: 'm_integrals', subject: 'maths', year: 12, name: 'Indefinite & Definite Integrals', questions: 2 },
    { id: 'm_integrals_app', subject: 'maths', year: 12, name: 'Area Under Curves', questions: 1 },
    { id: 'm_diff_equations', subject: 'maths', year: 12, name: 'Differential Equations', questions: 1 },
    { id: 'm_vectors_12', subject: 'maths', year: 12, name: 'Vector Algebra (12th)', questions: 2 },
    { id: 'm_geometry_3d', subject: 'maths', year: 12, name: 'Three Dimensional Geometry (3D)', questions: 2 },
    { id: 'm_probability_12', subject: 'maths', year: 12, name: 'Probability (12th)', questions: 2 }
];

// STATE INITIALIZATION
let appState = {
    progress: {},      // Format: { chapterId: { concept: false, pyq: false, rev1: false, rev2: false, note: '' } }
    testHistory: [],   // Format: Array of { id, date, name, phys, chem, maths, total, max, rank }
    activeStudent: 'N Sai Varun (5842146)', // Locked Student Name
    activeSubject: 'physics',
    activeYearFilter: 'all',
    activeCompletionFilter: 'all',
    searchQuery: ''
};

// Global variables
let marksChart = null;
let parsedExcelTempData = null; // Store temp parsed excel entries if selecting a student name is required

// DOM LOADED TRIGGER
document.addEventListener('DOMContentLoaded', () => {
    loadStateFromStorage();
    initApp();
});

// LOAD DATA
function loadStateFromStorage() {
    const saved = localStorage.getItem('jee_tracker_state');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (parsed && typeof parsed === 'object') {
                appState = { ...appState, ...parsed };
            }
        } catch (e) {
            console.error("Error reading saved state:", e);
        }
    }
    
    // Always lock to N Sai Varun
    appState.activeStudent = 'N Sai Varun (5842146)';
    
    // Ensure appState.progress is a valid object
    if (!appState.progress || typeof appState.progress !== 'object') {
        appState.progress = {};
    }
    
    // Initialize or heal all chapter nodes in progress state
    CHAPTERS_DB.forEach(ch => {
        let prog = appState.progress[ch.id];
        if (!prog || typeof prog !== 'object') {
            appState.progress[ch.id] = {
                concept: false,
                pyq: false,
                rev1: false,
                rev2: false,
                note: ''
            };
        } else {
            // Heal individual keys if they are missing or null
            if (prog.concept === undefined || prog.concept === null) prog.concept = false;
            if (prog.pyq === undefined || prog.pyq === null) prog.pyq = false;
            if (prog.rev1 === undefined || prog.rev1 === null) prog.rev1 = false;
            if (prog.rev2 === undefined || prog.rev2 === null) prog.rev2 = false;
            if (prog.note === undefined || prog.note === null) prog.note = '';
        }
    });
}

// SAVE DATA
function saveStateToStorage() {
    localStorage.setItem('jee_tracker_state', JSON.stringify(appState));
    calculateSyllabusStats();
    updateMotherAlerts();
}

// INITIALIZE APP LOGIC
function initApp() {
    // 1. Setup Navigation
    setupNavControls();
    
    // 2. Render Chapters Checklist
    renderChapters();
    
    // 3. Stats & Alerts
    calculateSyllabusStats();
    updateMotherAlerts();

    // 4. Excel Upload Widget & Manual Entry Modal
    setupUploader();
    setupModals();
    
    // 5. Setup Chart
    renderPerformanceChart();
}

// NAVIGATION CONTROLS SETUP
function setupNavControls() {
    // 1. Mobile Bottom Navigation Tabs Switching
    const navTabs = document.querySelectorAll('.bottom-nav .nav-tab');
    navTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const viewId = e.currentTarget.dataset.view;
            switchView(viewId);
        });
    });

    // 2. Subject Switch Tabs
    const tabs = document.querySelectorAll('.sub-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            appState.activeSubject = tab.dataset.subject;
            renderChapters();
        });
    });

    // 3. Year Filter segmented control
    const yearBtns = document.querySelectorAll('.seg-btn');
    yearBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            yearBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            appState.activeYearFilter = btn.dataset.year;
            renderChapters();
        });
    });

    // 4. Completion State Filter
    const compFilter = document.getElementById('completionFilter');
    if (compFilter) {
        compFilter.addEventListener('change', (e) => {
            appState.activeCompletionFilter = e.target.value;
            renderChapters();
        });
    }

    // 5. Keyword Search
    const searchInput = document.getElementById('chapterSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            appState.searchQuery = e.target.value.toLowerCase();
            renderChapters();
        });
    }

    // 6. Main Reset Button
    document.getElementById('resetDataBtn').addEventListener('click', () => {
        if (confirm("WARNING! This will clear all checklist progress, chapter notes, and exam scores history. This action CANNOT be undone. Are you sure?")) {
            localStorage.removeItem('jee_tracker_state');
            appState.progress = {};
            appState.testHistory = [];
            appState.activeStudent = 'N Sai Varun (5842146)';
            
            // Re-init
            CHAPTERS_DB.forEach(ch => {
                appState.progress[ch.id] = { concept: false, pyq: false, rev1: false, rev2: false, note: '' };
            });
            
            saveStateToStorage();
            renderChapters();
            renderPerformanceChart();
            
            // Go to Dashboard
            switchView('viewDashboard');
            
            alert("Application data reset successfully.");
        }
    });
}

// SWITCH ACTIVE PAGE VIEW
function switchView(viewId) {
    document.querySelectorAll('.app-view').forEach(view => {
        view.classList.remove('active');
    });
    document.querySelectorAll('.bottom-nav .nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    const targetView = document.getElementById(viewId);
    if (targetView) targetView.classList.add('active');
    
    const targetTab = document.querySelector(`.bottom-nav .nav-tab[data-view="${viewId}"]`);
    if (targetTab) targetTab.classList.add('active');

    // Re-render chart to ensure Canvas elements scale properly to new display size
    if (viewId === 'viewDashboard') {
        renderPerformanceChart();
    }
}

// RENDER CHAPTERS CHECKLIST
function renderChapters() {
    const container = document.getElementById('chaptersContainer');
    container.innerHTML = '';
    
    // Filter chapters based on subject, year, progress, search
    const filtered = CHAPTERS_DB.filter(ch => {
        // Subject match
        if (ch.subject !== appState.activeSubject) return false;
        
        // Class/Year match
        if (appState.activeYearFilter !== 'all' && ch.year != appState.activeYearFilter) return false;
        
        // Search Keyword Match
        if (appState.searchQuery && !ch.name.toLowerCase().includes(appState.searchQuery)) return false;
        
        // Completion state matching
        const progress = appState.progress[ch.id];
        const isCompleted = progress.concept && progress.pyq && progress.rev1 && progress.rev2;
        if (appState.activeCompletionFilter === 'completed' && !isCompleted) return false;
        if (appState.activeCompletionFilter === 'incomplete' && isCompleted) return false;
        
        return true;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div class="no-data-placeholder"><p>No chapters match your selected filters. Try broadening your criteria.</p></div>`;
        return;
    }

    filtered.forEach(ch => {
        const prog = appState.progress[ch.id];
        const card = document.createElement('div');
        card.className = 'chapter-card';
        card.dataset.id = ch.id;

        card.innerHTML = `
            <div class="chapter-main-info">
                <div class="chapter-meta">
                    <span class="badge-year ${ch.year === 11 ? 'badge-y11' : 'badge-y12'}">Class ${ch.year}</span>
                    <span class="chapter-weight">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                        Avg. Questions: ${ch.questions}
                    </span>
                </div>
                <div class="chapter-name">${ch.name}</div>
            </div>
            
            <div class="checkbox-group">
                <!-- Concept Coverage -->
                <label class="checkbox-container">
                    <input type="checkbox" class="chk-concept" data-pillar="concept" ${prog.concept ? 'checked' : ''}>
                    <span class="custom-chk">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </span>
                    <span class="chk-lbl">Concept</span>
                </label>

                <!-- PYQs -->
                <label class="checkbox-container">
                    <input type="checkbox" class="chk-pyq" data-pillar="pyq" ${prog.pyq ? 'checked' : ''}>
                    <span class="custom-chk">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </span>
                    <span class="chk-lbl">PYQs</span>
                </label>

                <!-- 1st Revision -->
                <label class="checkbox-container">
                    <input type="checkbox" class="chk-rev1" data-pillar="rev1" ${prog.rev1 ? 'checked' : ''}>
                    <span class="custom-chk">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </span>
                    <span class="chk-lbl">Rev 1</span>
                </label>

                <!-- 2nd Revision -->
                <label class="checkbox-container">
                    <input type="checkbox" class="chk-rev2" data-pillar="rev2" ${prog.rev2 ? 'checked' : ''}>
                    <span class="custom-chk">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </span>
                    <span class="chk-lbl">Rev 2</span>
                </label>
            </div>

            <!-- Notes Section -->
            <div class="note-container">
                <div class="note-header">
                    <span>Mother-Son Notes</span>
                </div>
                <textarea class="note-input" placeholder="Son's verbal updates (e.g. 'Difficult formulas', 'Solved standard book')">${prog.note || ''}</textarea>
            </div>
        `;

        // Checkbox events listener
        const checkboxes = card.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(chk => {
            chk.addEventListener('change', (e) => {
                const pillar = e.target.dataset.pillar;
                appState.progress[ch.id][pillar] = e.target.checked;
                saveStateToStorage();
            });
        });

        // Notes event listener
        const noteArea = card.querySelector('.note-input');
        noteArea.addEventListener('input', (e) => {
            appState.progress[ch.id].note = e.target.value;
            saveStateToStorage();
        });

        container.appendChild(card);
    });
}

// CALCULATE SYLLABUS STATS FOR RING AND BARS
function calculateSyllabusStats() {
    const totalChapters = CHAPTERS_DB.length;
    let totalChecks = totalChapters * 4;
    let checkedCount = 0;
    
    let conceptChecked = 0;
    let pyqChecked = 0;
    let rev1Checked = 0;
    let rev2Checked = 0;

    // Subject breakdown metrics
    let subjectStats = {
        physics: { total: 0, checked: 0 },
        chemistry: { total: 0, checked: 0 },
        maths: { total: 0, checked: 0 }
    };

    CHAPTERS_DB.forEach(ch => {
        const prog = appState.progress[ch.id];
        
        subjectStats[ch.subject].total += 4;

        if (prog.concept) { checkedCount++; conceptChecked++; subjectStats[ch.subject].checked++; }
        if (prog.pyq) { checkedCount++; pyqChecked++; subjectStats[ch.subject].checked++; }
        if (prog.rev1) { checkedCount++; rev1Checked++; subjectStats[ch.subject].checked++; }
        if (prog.rev2) { checkedCount++; rev2Checked++; subjectStats[ch.subject].checked++; }
    });

    // 1. Overall Ring Percent Calculation
    const overallPct = Math.round((checkedCount / totalChecks) * 100) || 0;
    document.getElementById('overallPercentageText').innerText = overallPct + '%';
    
    // Update SVG Stroke Offset
    const circle = document.getElementById('overallProgressRing');
    const radius = parseFloat(circle.getAttribute('r')) || 45;
    const circumference = radius * 2 * Math.PI;
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    const offset = circumference - (overallPct / 100) * circumference;
    circle.style.strokeDashoffset = offset;

    // 2. Bar Breakdown Calculations
    document.getElementById('conceptsBarText').innerText = `${conceptChecked}/${totalChapters}`;
    document.getElementById('conceptsBar').style.width = `${(conceptChecked / totalChapters) * 100}%`;

    document.getElementById('pyqsBarText').innerText = `${pyqChecked}/${totalChapters}`;
    document.getElementById('pyqsBar').style.width = `${(pyqChecked / totalChapters) * 100}%`;

    document.getElementById('rev1BarText').innerText = `${rev1Checked}/${totalChapters}`;
    document.getElementById('rev1Bar').style.width = `${(rev1Checked / totalChapters) * 100}%`;

    document.getElementById('rev2BarText').innerText = `${rev2Checked}/${totalChapters}`;
    document.getElementById('rev2Bar').style.width = `${(rev2Checked / totalChapters) * 100}%`;

    // 3. Tab Badges Completion
    const physPct = Math.round((subjectStats.physics.checked / subjectStats.physics.total) * 100) || 0;
    const chemPct = Math.round((subjectStats.chemistry.checked / subjectStats.chemistry.total) * 100) || 0;
    const mathPct = Math.round((subjectStats.maths.checked / subjectStats.maths.total) * 100) || 0;

    document.getElementById('badgePhys').innerText = `${physPct}%`;
    document.getElementById('badgeChem').innerText = `${chemPct}%`;
    document.getElementById('badgeMath').innerText = `${mathPct}%`;
}

// GENERATE MOTHER'S SMART ALERTS
function updateMotherAlerts() {
    const list = document.getElementById('motherAlertsList');
    list.innerHTML = '';

    const alerts = [];

    // Analyze high weightage chapters which aren't started
    const highWeightNotStarted = CHAPTERS_DB.filter(ch => {
        const prog = appState.progress[ch.id];
        return ch.questions >= 2 && !prog.concept && !prog.pyq;
    });

    if (highWeightNotStarted.length > 0) {
        // Take up to 2 high weightage not started chapters
        highWeightNotStarted.slice(0, 2).forEach(ch => {
            alerts.push({
                type: 'warning',
                text: `🔥 <strong>High Weightage Alert:</strong> The chapter <strong>"${ch.name}"</strong> (${SUBJECTS[ch.subject]}) typically asks ~${ch.questions} questions in JEE Main but hasn't been started. Encourage him to learn this soon.`
            });
        });
    }

    // Analyze chapters with Concepts done but PYQs pending
    const conceptDonePyqPending = CHAPTERS_DB.filter(ch => {
        const prog = appState.progress[ch.id];
        return prog.concept && !prog.pyq;
    });

    if (conceptDonePyqPending.length > 0) {
        conceptDonePyqPending.slice(0, 2).forEach(ch => {
            alerts.push({
                type: 'info',
                text: `✏️ <strong>Practice Needed:</strong> Concepts for <strong>"${ch.name}"</strong> (${SUBJECTS[ch.subject]}) are finished, but PYQs are pending. Ask if he solved previous papers for this.`
            });
        });
    }

    // Analyze chapters ready for Revision
    const readyForRev1 = CHAPTERS_DB.filter(ch => {
        const prog = appState.progress[ch.id];
        return prog.concept && prog.pyq && !prog.rev1;
    });

    if (readyForRev1.length > 0) {
        readyForRev1.slice(0, 1).forEach(ch => {
            alerts.push({
                type: 'success',
                text: `🔄 <strong>Ready for Revision:</strong> <strong>"${ch.name}"</strong> has concepts & PYQs done. It's ready for the 1st Revision.`
            });
        });
    }

    // Analyze weak test performance correlations (Math, Chem, Phys averages)
    if (appState.testHistory.length > 0) {
        let totals = { phys: 0, chem: 0, maths: 0, count: 0 };
        appState.testHistory.forEach(t => {
            totals.phys += t.phys;
            totals.chem += t.chem;
            totals.maths += t.maths;
            totals.count++;
        });

        const avgPhys = totals.phys / totals.count;
        const avgChem = totals.chem / totals.count;
        const avgMath = totals.maths / totals.count;

        // Check if any subject average is below 50% of the max target marks (usually 120 marks per subject)
        const targetPercent = 50; // 50%
        const maxSubMarks = appState.testHistory[0].max || 120;
        
        if ((avgMath / maxSubMarks) * 100 < targetPercent) {
            alerts.push({
                type: 'warning',
                text: `📈 <strong>Score Alert:</strong> Mathematics weekly test scores are low (avg: ${Math.round(avgMath)}/${maxSubMarks}). Advise him to focus on conceptual clarity in high weightage Math chapters.`
            });
        }
        if ((avgPhys / maxSubMarks) * 100 < targetPercent) {
            alerts.push({
                type: 'warning',
                text: `📈 <strong>Score Alert:</strong> Physics test scores average is around ${Math.round(avgPhys)}/${maxSubMarks}. Review formula logs.`
            });
        }
        if ((avgChem / maxSubMarks) * 100 < targetPercent) {
            alerts.push({
                type: 'warning',
                text: `📈 <strong>Score Alert:</strong> Chemistry score averages are low (avg: ${Math.round(avgChem)}/${maxSubMarks}). Organic reaction mechanisms or Inorganic facts might need attention.`
            });
        }
    }

    if (alerts.length === 0) {
        list.innerHTML = `
            <div class="alert-item default-alert">
                <p>Everything looks balanced! Encourage your son to keep marking completed concepts, solving PYQs, and logging notes weekly.</p>
            </div>
        `;
    } else {
        alerts.forEach(alt => {
            const item = document.createElement('div');
            item.className = `alert-item ${alt.type}`;
            item.innerHTML = alt.text;
            list.appendChild(item);
        });
    }
}

// UPLOADER WIDGET LOGIC
function setupUploader() {
    const dropzone = document.getElementById('pdfDropzone');
    const fileInput = document.getElementById('pdfFileInput');

    // Trigger click on browse
    dropzone.addEventListener('click', () => fileInput.click());

    // Drag-over styling
    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('dragover');
    });

    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files.length > 0) {
            parsePdfFile(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            parsePdfFile(e.target.files[0]);
        }
    });

    // Close and Cancel buttons for PDF Confirm Modal
    const pdfConfirmModal = document.getElementById('pdfConfirmModal');
    document.getElementById('closePdfConfirmModal').addEventListener('click', () => pdfConfirmModal.classList.add('hidden'));
    document.getElementById('cancelPdfConfirm').addEventListener('click', () => pdfConfirmModal.classList.add('hidden'));

    // Submit handler for PDF Confirm Form
    const pdfConfirmForm = document.getElementById('pdfConfirmForm');
    pdfConfirmForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const testName = document.getElementById('pdfTestName').value.trim();
        const testDate = document.getElementById('pdfTestDate').value;
        const phys = parseInt(document.getElementById('pdfPhysMarks').value) || 0;
        const chem = parseInt(document.getElementById('pdfChemMarks').value) || 0;
        const maths = parseInt(document.getElementById('pdfMathMarks').value) || 0;
        const max = parseInt(document.getElementById('pdfMaxMarks').value) || 120;
        const rankVal = document.getElementById('pdfTestRank').value;
        const rank = rankVal ? parseInt(rankVal) : null;

        const newTest = {
            id: 'test_' + Date.now(),
            date: testDate,
            name: testName,
            phys,
            chem,
            maths,
            total: phys + chem + maths,
            max,
            rank
        };

        // Prevent duplicate uploads for the exact same test name
        const isDuplicate = appState.testHistory.some(t => t.name.toLowerCase() === testName.toLowerCase());
        if (isDuplicate) {
            if (!confirm(`A test with the name "${testName}" already exists. Do you want to overwrite it?`)) {
                return;
            }
            appState.testHistory = appState.testHistory.filter(t => t.name.toLowerCase() !== testName.toLowerCase());
        }

        appState.testHistory.push(newTest);
        appState.testHistory.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        saveStateToStorage();
        renderPerformanceChart();
        pdfConfirmModal.classList.add('hidden');
        
        alert("Extracted marks saved successfully!");
    });
}

// PARSE PDF FILE LOCAL USING PDF.JS
async function parsePdfFile(file) {
    const reader = new FileReader();
    reader.onload = async function(e) {
        try {
            const typedarray = new Uint8Array(e.target.result);
            
            // Load PDF document using pdfjsLib
            const loadingTask = pdfjsLib.getDocument({ data: typedarray });
            const pdf = await loadingTask.promise;
            
            let foundStudentRow = null;
            let pageNumFound = -1;
            let textRowsOnPage = []; // Store rows of the page containing the student
            
            // Loop through each page to find the student
            const targetAdmission = "5842146";
            const targetNameKeywords = ["sai varun", "sai_varun", "saivarun"];
            
            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                
                // Group items by vertical Y-coordinate to reconstruct rows
                const items = textContent.items.map(item => ({
                    text: item.str.trim(),
                    x: item.transform[4],
                    y: item.transform[5],
                    w: item.width
                })).filter(item => item.text !== "");
                
                if (items.length === 0) continue;
                
                // Construct rows: group items whose y-coordinates are within a delta threshold (e.g., 5px)
                const rows = [];
                items.forEach(item => {
                    let matchedRow = rows.find(r => Math.abs(r.y - item.y) < 5);
                    if (matchedRow) {
                        matchedRow.items.push(item);
                    } else {
                        rows.push({
                            y: item.y,
                            items: [item]
                        });
                    }
                });
                
                // Sort rows from top to bottom (Y descending)
                rows.sort((a, b) => b.y - a.y);
                
                // Sort cells in each row from left to right (X ascending)
                rows.forEach(r => {
                    r.items.sort((a, b) => a.x - b.x);
                    r.textLine = r.items.map(cell => cell.text).join("\t");
                });
                
                // Check if target student is on this page
                const studentRowIndex = rows.findIndex(r => {
                    const lineLower = r.textLine.toLowerCase();
                    return lineLower.includes(targetAdmission) || 
                           targetNameKeywords.some(kw => lineLower.includes(kw));
                });
                
                if (studentRowIndex !== -1) {
                    foundStudentRow = rows[studentRowIndex];
                    pageNumFound = i;
                    textRowsOnPage = rows;
                    break;
                }
            }
            
            if (!foundStudentRow) {
                alert(`Could not find student "N Sai Varun" or Admission Number "5842146" in the uploaded PDF. Please verify this is the correct Narayana weekly marks PDF.`);
                return;
            }
            
            console.log("Student Row Found: ", foundStudentRow.textLine);
            
            // Guessed test name
            let testNameGuess = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]/g, ' ');
            
            // Extract scores from the student row
            const scores = extractScoresFromPdfRow(foundStudentRow, textRowsOnPage);
            
            // Open and pre-fill preview dialog
            openPdfConfirmationDialog(testNameGuess, scores);
            
        } catch (error) {
            console.error("PDF Parsing Error: ", error);
            alert("Failed to parse PDF document. Please make sure the file is a valid PDF.");
        }
    };
    reader.readAsArrayBuffer(file);
}

// EXTRACT SCORES FROM ROW
function extractScoresFromPdfRow(studentRow, allRows) {
    let physics = 0;
    let chemistry = 0;
    let mathematics = 0;
    let rank = null;
    
    // 1. Locate heading row to try and align columns
    // We scan rows above the student row (e.g. within 15 rows above)
    let headerRow = null;
    const studentIdx = allRows.indexOf(studentRow);
    const startScanIdx = Math.max(0, studentIdx - 15);
    
    let headerMappings = { phy: null, chem: null, maths: null, total: null, rank: null };
    
    for (let i = studentIdx - 1; i >= startScanIdx; i--) {
        const row = allRows[i];
        let hasSubjectHeaders = false;
        
        row.items.forEach(cell => {
            const txt = cell.text.toLowerCase();
            if (txt.includes('phy') || txt === 'p' || txt === 'physics' || txt.includes('sec-1')) {
                headerMappings.phy = cell.x;
                hasSubjectHeaders = true;
            } else if (txt.includes('chem') || txt === 'c' || txt === 'chemistry' || txt.includes('che') || txt.includes('sec-2')) {
                headerMappings.chem = cell.x;
                hasSubjectHeaders = true;
            } else if (txt.includes('math') || txt === 'm' || txt === 'mathematics' || txt.includes('mat') || txt.includes('sec-3')) {
                headerMappings.maths = cell.x;
                hasSubjectHeaders = true;
            } else if (txt === 'total' || txt === 'tot' || txt === 'gt' || txt.includes('grand')) {
                headerMappings.total = cell.x;
            } else if (txt.includes('rank') || txt === 'cr' || txt === 'sr' || txt === 'r') {
                headerMappings.rank = cell.x;
            }
        });
        
        if (hasSubjectHeaders) {
            headerRow = row;
            break;
        }
    }
    
    // We filter the cells in studentRow that are numeric values
    // Admission number is usually numeric but is large (5842146). Let's exclude admission number 5842146 and any cell with letters.
    const numericCells = studentRow.items.filter(cell => {
        const val = cell.text.trim();
        // Check if it is a number and not equal to the admission number or parts of it
        const isNum = !isNaN(val) && val !== '';
        const isNotAdmission = val !== '5842146' && val.length < 6; // admission is 7 chars
        return isNum && isNotAdmission;
    });
    
    console.log("Filtered numeric cells in row: ", numericCells.map(c => `${c.text} (x:${c.x})`));
    
    if (headerMappings.phy !== null || headerMappings.chem !== null || headerMappings.maths !== null) {
        // We have headers! Map each numeric cell to the nearest header x-coordinate
        numericCells.forEach(cell => {
            const val = parseFloat(cell.text) || 0;
            
            // Find closest header
            let minDistance = Infinity;
            let closestKey = null;
            
            for (const [key, headerX] of Object.entries(headerMappings)) {
                if (headerX === null) continue;
                const distance = Math.abs(cell.x - headerX);
                if (distance < minDistance) {
                    minDistance = distance;
                    closestKey = key;
                }
            }
            
            // Assign if within reasonable proximity (e.g. 50px) or just closest
            if (closestKey === 'phy') physics = val;
            else if (closestKey === 'chem') chemistry = val;
            else if (closestKey === 'maths') mathematics = val;
            else if (closestKey === 'rank') rank = Math.round(val);
        });
        
        console.log(`Mapped via headers: Physics=${physics}, Chemistry=${chemistry}, Math=${mathematics}, Rank=${rank}`);
    } else {
        // 2. No headers found. Use fallback heuristics based on number of items
        // Narayana sheets typically list scores in M-P-C or P-C-M order, followed by Total, then Rank.
        // Let's parse numbers in left-to-right order
        const vals = numericCells.map(cell => parseFloat(cell.text) || 0);
        
        if (vals.length >= 3) {
            // Assume the first 3 numbers are Physics, Chemistry, Maths (standard order)
            physics = vals[0] || 0;
            chemistry = vals[1] || 0;
            mathematics = vals[2] || 0;
            
            // If there's a 4th number and it is larger than subjects, it's total, rank could be 5th
            if (vals.length === 4) {
                // If the 4th is small, it might be rank, and total is missing.
                if (vals[3] < 120 && vals[3] !== physics + chemistry + mathematics) {
                    rank = Math.round(vals[3]);
                }
            } else if (vals.length >= 5) {
                // Heuristic: vals[3] is total, vals[4] is rank
                rank = Math.round(vals[4]);
            }
        }
        console.log(`Mapped via fallback: Physics=${physics}, Chemistry=${chemistry}, Math=${mathematics}, Rank=${rank}`);
    }
    
    return {
        phys: physics,
        chem: chemistry,
        maths: mathematics,
        rank: rank
    };
}

// OPEN PDF CONFIRMATION DIALOG
function openPdfConfirmationDialog(testName, scores) {
    document.getElementById('pdfTestName').value = testName;
    document.getElementById('pdfTestDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('pdfPhysMarks').value = scores.phys;
    document.getElementById('pdfChemMarks').value = scores.chem;
    document.getElementById('pdfMathMarks').value = scores.maths;
    document.getElementById('pdfMaxMarks').value = 120; // default max
    document.getElementById('pdfTestRank').value = scores.rank || '';
    
    document.getElementById('pdfConfirmModal').classList.remove('hidden');
}

// PERFORMANCE CHART RENDER
function renderPerformanceChart() {
    const chartCanvas = document.getElementById('marksTrendChart');
    const noDataPlaceholder = document.getElementById('noChartData');
    const statsGrid = document.getElementById('marksStatsSummary');

    if (appState.testHistory.length === 0) {
        chartCanvas.classList.add('hidden');
        noDataPlaceholder.classList.remove('hidden');
        statsGrid.classList.add('hidden');
        if (marksChart) {
            marksChart.destroy();
            marksChart = null;
        }
        return;
    }

    chartCanvas.classList.remove('hidden');
    noDataPlaceholder.classList.add('hidden');
    statsGrid.classList.remove('hidden');

    // Compile chart data
    const labels = appState.testHistory.map(t => {
        const d = new Date(t.date);
        return `${d.getDate()} ${d.toLocaleString('default', { month: 'short' })} \n(${t.name.substring(0, 10)}...)`;
    });

    const datasetTotal = appState.testHistory.map(t => t.total);
    const datasetPhys = appState.testHistory.map(t => t.phys);
    const datasetChem = appState.testHistory.map(t => t.chem);
    const datasetMath = appState.testHistory.map(t => t.maths);

    const ctx = chartCanvas.getContext('2d');
    
    if (marksChart) {
        marksChart.destroy();
    }

    marksChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Total Marks',
                    data: datasetTotal,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3,
                    yAxisID: 'y'
                },
                {
                    label: 'Physics',
                    data: datasetPhys,
                    borderColor: '#00d2ff',
                    borderWidth: 1.5,
                    fill: false,
                    tension: 0.2,
                    borderDash: [5, 5],
                    yAxisID: 'ySubject'
                },
                {
                    label: 'Chemistry',
                    data: datasetChem,
                    borderColor: '#00e575',
                    borderWidth: 1.5,
                    fill: false,
                    tension: 0.2,
                    borderDash: [5, 5],
                    yAxisID: 'ySubject'
                },
                {
                    label: 'Maths',
                    data: datasetMath,
                    borderColor: '#bd00ff',
                    borderWidth: 1.5,
                    fill: false,
                    tension: 0.2,
                    borderDash: [5, 5],
                    yAxisID: 'ySubject'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        boxWidth: 10,
                        font: { size: 9 },
                        color: '#94a3b8'
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const index = context.dataIndex;
                            const test = appState.testHistory[index];
                            let label = `${context.dataset.label}: ${context.raw}`;
                            if (context.datasetIndex === 0 && test.rank) {
                                label += ` (Rank: ${test.rank})`;
                            }
                            return label;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.03)' },
                    ticks: { color: '#94a3b8', font: { size: 9 } }
                },
                y: {
                    title: { display: true, text: 'Total Marks (360)', color: '#10b981', font: { size: 10 } },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#94a3b8' },
                    min: 0,
                    max: 360
                },
                ySubject: {
                    title: { display: true, text: 'Subject Marks (120)', color: '#00d2ff', font: { size: 10 } },
                    position: 'right',
                    grid: { drawOnChartArea: false },
                    ticks: { color: '#94a3b8' },
                    min: 0,
                    max: 120
                }
            }
        }
    });

    // Update mini boxes
    const lastTest = appState.testHistory[appState.testHistory.length - 1];
    document.getElementById('lastTotalMarks').innerText = `${lastTest.total}/${lastTest.max * 3}`;
    
    const sumTotal = appState.testHistory.reduce((acc, t) => acc + t.total, 0);
    const avgScore = Math.round(sumTotal / appState.testHistory.length);
    document.getElementById('avgTotalMarks').innerText = `${avgScore}/360`;

    const ranksList = appState.testHistory.map(t => t.rank).filter(r => r !== null);
    if (ranksList.length > 0) {
        document.getElementById('bestRank').innerText = Math.min(...ranksList);
    } else {
        document.getElementById('bestRank').innerText = '--';
    }
}

// SETUP MODAL WINDOWS
function setupModals() {
    // Manual Marks Modal Elements
    const manualModal = document.getElementById('manualMarksModal');
    const openManualBtn = document.getElementById('addManualMarksBtn');
    const closeManualBtn = document.getElementById('closeManualMarksModal');
    const cancelManualBtn = document.getElementById('cancelManualMarks');
    const manualForm = document.getElementById('manualMarksForm');
    
    // Autofilling Today's Date
    document.getElementById('testDate').value = new Date().toISOString().split('T')[0];

    // Calculators
    const pInput = document.getElementById('physMarks');
    const cInput = document.getElementById('chemMarks');
    const mInput = document.getElementById('mathMarks');
    const calcText = document.getElementById('calcTotalText');

    function updateCalculatedTotal() {
        const p = parseInt(pInput.value) || 0;
        const c = parseInt(cInput.value) || 0;
        const m = parseInt(mInput.value) || 0;
        const subMax = parseInt(document.getElementById('maxMarks').value) || 120;
        calcText.innerText = `${p + c + m} / ${subMax * 3}`;
    }

    [pInput, cInput, mInput, document.getElementById('maxMarks')].forEach(inp => {
        inp.addEventListener('input', updateCalculatedTotal);
    });

    // Toggle Modal visibility
    openManualBtn.addEventListener('click', () => {
        updateCalculatedTotal();
        manualModal.classList.remove('hidden');
    });
    
    const hideManualModal = () => manualModal.classList.add('hidden');
    closeManualBtn.addEventListener('click', hideManualModal);
    cancelManualBtn.addEventListener('click', hideManualModal);

    // Save Manual Test Marks
    manualForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const testName = document.getElementById('testName').value.trim();
        const testDate = document.getElementById('testDate').value;
        const rank = parseInt(document.getElementById('testRank').value) || null;
        const phys = parseInt(pInput.value) || 0;
        const chem = parseInt(cInput.value) || 0;
        const maths = parseInt(mInput.value) || 0;
        const max = parseInt(document.getElementById('maxMarks').value) || 120;

        const newTest = {
            id: 'test_' + Date.now(),
            date: testDate,
            name: testName,
            phys,
            chem,
            maths,
            total: phys + chem + maths,
            max,
            rank
        };

        appState.testHistory.push(newTest);
        appState.testHistory.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        saveStateToStorage();
        renderPerformanceChart();
        hideManualModal();
        
        // Reset form fields
        manualForm.reset();
        document.getElementById('testDate').value = new Date().toISOString().split('T')[0];
        
        alert("Manual test scores saved successfully!");
    });

    // Test History Table Modal Elements
    const historyModal = document.getElementById('testHistoryModal');
    const openHistoryBtn = document.getElementById('viewHistoryBtn');
    const closeHistoryBtn1 = document.getElementById('closeHistoryModal');
    const closeHistoryBtn2 = document.getElementById('closeHistoryModalBtn');

    openHistoryBtn.addEventListener('click', () => {
        renderHistoryTable();
        historyModal.classList.remove('hidden');
    });

    const hideHistoryModal = () => historyModal.classList.add('hidden');
    closeHistoryBtn1.addEventListener('click', hideHistoryModal);
    closeHistoryBtn2.addEventListener('click', hideHistoryModal);

    // Backup & Restore Modal Elements
    const backupModal = document.getElementById('backupRestoreModal');
    const openBackupBtn = document.getElementById('backupRestoreBtn');
    const closeBackupBtn1 = document.getElementById('closeBackupModal');
    const closeBackupBtn2 = document.getElementById('closeBackupModalBtn');

    openBackupBtn.addEventListener('click', () => {
        document.getElementById('importFeedbackMsg').className = 'feedback-msg';
        document.getElementById('importFeedbackMsg').innerText = '';
        backupModal.classList.remove('hidden');
    });

    const hideBackupModal = () => backupModal.classList.add('hidden');
    closeBackupBtn1.addEventListener('click', hideBackupModal);
    closeBackupBtn2.addEventListener('click', hideBackupModal);

    // Export Action
    document.getElementById('exportBackupBtn').addEventListener('click', () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState));
        const downloadAnchor = document.createElement('a');
        
        const timestamp = new Date().toISOString().split('T')[0];
        const studentName = appState.activeStudent ? `_${appState.activeStudent.replace(/\s+/g, '_')}` : '';
        
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `JEE_Main_Tracker_Backup${studentName}_${timestamp}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
    });

    // Import Action Trigger
    const importInput = document.getElementById('importFileInput');
    document.getElementById('triggerImportBtn').addEventListener('click', () => {
        importInput.click();
    });

    importInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        const feedback = document.getElementById('importFeedbackMsg');

        reader.onload = function(evt) {
            try {
                const parsed = JSON.parse(evt.target.result);
                
                // Simple validation to check structure
                if (parsed.progress || parsed.testHistory) {
                    appState.progress = parsed.progress || {};
                    appState.testHistory = parsed.testHistory || [];
                    appState.activeStudent = parsed.activeStudent || '';
                    
                    // Re-fill missing progress chapters
                    CHAPTERS_DB.forEach(ch => {
                        if (!appState.progress[ch.id]) {
                            appState.progress[ch.id] = { concept: false, pyq: false, rev1: false, rev2: false, note: '' };
                        }
                    });

                    saveStateToStorage();
                    renderChapters();
                    renderPerformanceChart();

                     // Sync with local student state
                     appState.activeStudent = 'N Sai Varun (5842146)';

                    feedback.className = 'feedback-msg success';
                    feedback.innerText = "Backup imported successfully! Closing modal...";
                    
                    setTimeout(() => {
                        hideBackupModal();
                    }, 1200);
                } else {
                    throw new Error("Invalid file structure.");
                }
            } catch (err) {
                feedback.className = 'feedback-msg error';
                feedback.innerText = "Error: Invalid backup file. Please make sure it is a JSON file generated by this application.";
            }
        };
        reader.readAsText(file);
    });
}

// RENDER MARKS HISTORY TABLE
function renderHistoryTable() {
    const tableBody = document.getElementById('historyTableBody');
    const noHistory = document.getElementById('noHistoryData');
    const historyTable = document.getElementById('historyTable');

    tableBody.innerHTML = '';

    if (appState.testHistory.length === 0) {
        noHistory.classList.remove('hidden');
        historyTable.classList.add('hidden');
        return;
    }

    noHistory.classList.add('hidden');
    historyTable.classList.remove('hidden');

    appState.testHistory.forEach((t, idx) => {
        const tr = document.createElement('tr');
        
        const percentage = Math.round((t.total / (t.max * 3)) * 100);
        
        tr.innerHTML = `
            <td>${t.date}</td>
            <td><strong>${t.name}</strong></td>
            <td><span class="td-badge td-badge-physics">${t.phys} / ${t.max}</span></td>
            <td><span class="td-badge td-badge-chemistry">${t.chem} / ${t.max}</span></td>
            <td><span class="td-badge td-badge-maths">${t.maths} / ${t.max}</span></td>
            <td><span class="td-badge td-badge-total">${t.total} / ${t.max * 3}</span></td>
            <td><strong>${percentage}%</strong></td>
            <td>${t.rank ? `Rank ${t.rank}` : '--'}</td>
            <td>
                <button class="btn-icon delete-test-btn" data-id="${t.id}" title="Delete score">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
            </td>
        `;

        tr.querySelector('.delete-test-btn').addEventListener('click', (e) => {
            const id = e.currentTarget.dataset.id;
            if (confirm("Are you sure you want to delete this test score entry?")) {
                appState.testHistory = appState.testHistory.filter(item => item.id !== id);
                saveStateToStorage();
                renderPerformanceChart();
                renderHistoryTable();
            }
        });

        tableBody.appendChild(tr);
    });
}
