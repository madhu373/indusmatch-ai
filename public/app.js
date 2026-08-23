// --- IndusMatch AI - Frontend Controller logic ---

const BACKEND_URL = ''; // Local server hosted on same origin

// State variables
let productsList = [];
let activeTab = 'landing';
let demoActive = false;
let demoStep = 0;
let charts = {};

// Hardcoded product references matching server.js for quick lookup/spec preview
const clientProductDB = {
  "prod-x200-a": { name: "Industrial Motor X200-A", category: "Motors & Drives", power: "2 HP", voltage: "230V", shaft: "1/2 inch", id: "prod-x200-a" },
  "prod-x200-b": { name: "Industrial Motor X200-B", category: "Motors & Drives", power: "2 HP", voltage: "460V", shaft: "5/8 inch", id: "prod-x200-b" },
  "prod-x150": { name: "Compact Motor X150", category: "Motors & Drives", power: "1.5 HP", voltage: "230V", shaft: "1/2 inch", id: "prod-x150" },
  "prod-p300": { name: "Centrifugal Pump P300", category: "Pumps & Fluids", power: "2 HP req", voltage: "230V/460V", shaft: "5/8 inch", id: "prod-p300" },
  "prod-abc100": { name: "Vintage Motor ABC-100", category: "Motors & Drives", power: "2 HP", voltage: "230V", shaft: "1/2 inch", id: "prod-abc100" },
  "prod-xyz200": { name: "Modern Motor XYZ-200", category: "Motors & Drives", power: "2 HP", voltage: "230V", shaft: "5/8 inch", id: "prod-xyz200" },
  "prod-vfd900": { name: "Drive Controller VFD-900", category: "Motors & Drives", power: "5 HP cap", voltage: "230V/460V", shaft: "N/A", id: "prod-vfd900" }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initDashboard();
  initSelectors();
  initAnalyzerEvents();
  initCompatibilityEvents();
  initReplacementEvents();
  initDemoWalkthrough();
});

// --- Tab Switching Logic ---
function initTabs() {
  document.querySelectorAll('.nav-item').forEach(button => {
    button.addEventListener('click', () => {
      const target = button.getAttribute('data-tab');
      switchTab(target);
    });
  });
}

function switchTab(tabId) {
  activeTab = tabId;
  
  // Update sidebar menu buttons
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-tab') === tabId) {
      btn.classList.add('active');
    }
  });

  // Update views
  document.querySelectorAll('.app-view').forEach(view => {
    view.classList.remove('active');
  });
  const activeView = document.getElementById(`view-${tabId}`);
  if (activeView) activeView.classList.add('active');

  // Update headers
  const viewTitles = {
    landing: { title: "Home Gateway", sub: "Welcome to the IndusMatch AI Enterprise Suite" },
    dashboard: { title: "Intelligence Center", sub: "High-level inventory health status and data anomalies" },
    analysis: { title: "AI Product Analysis Console", sub: "Extract specifications, matches, and validate datasheets" },
    compatibility: { title: "Product Compatibility Hub", sub: "Analyze technical fit between industrial components" },
    replacement: { title: "Obsolete Product Replacement Engine", sub: "Find modern successors for discontinued hardware parts" },
    architecture: { title: "AI Agent Swarm Architecture", sub: "Interactive node path mapping representing backend logic layers" }
  };
  
  const headerInfo = viewTitles[tabId] || { title: "IndusMatch AI", sub: "" };
  document.getElementById('view-title').textContent = headerInfo.title;
  document.getElementById('view-subtitle').textContent = headerInfo.sub;

  // Run view-specific setups
  if (tabId === 'dashboard') {
    renderDashboardStats();
  } else if (tabId === 'architecture') {
    animateArchitectureNodes();
  }
}

// --- Dashboard Logic & Charts ---
async function initDashboard() {
  // Let Chart.js render with mock database values
  try {
    const response = await fetch(`${BACKEND_URL}/api/dashboard`);
    const data = await response.json();
    setupCharts(data);
  } catch (error) {
    console.error("Error loading dashboard metrics:", error);
  }
}

async function renderDashboardStats() {
  try {
    const response = await fetch(`${BACKEND_URL}/api/dashboard`);
    const data = await response.json();

    // Stats figures
    document.getElementById('stat-analyzed').textContent = data.stats.analyzedProducts;
    document.getElementById('stat-duplicates').textContent = data.stats.duplicatesFound;
    document.getElementById('stat-conflicts').textContent = data.stats.conflictsDetected;
    document.getElementById('stat-replacements').textContent = data.stats.obsoleteProducts;

    // Intelligence score dial
    const scoreVal = data.intelligenceScore;
    document.getElementById('gauge-score-value').textContent = scoreVal;
    
    // Circular gauge animation offset: 2 * PI * r = 2 * 3.14159 * 40 = 251.2
    // offset = 251.2 - (scoreVal / 100) * 251.2
    const offset = 251.2 - (scoreVal / 100) * 251.2;
    document.getElementById('dashboard-gauge').style.strokeDashoffset = offset;

    // Breakdown bars
    document.getElementById('val-completeness').textContent = `${data.scoreBreakdown.completeness}%`;
    document.getElementById('val-consistency').textContent = `${data.scoreBreakdown.consistency}%`;
    document.getElementById('val-confidence').textContent = `${data.scoreBreakdown.confidence}%`;
    document.getElementById('val-reliability').textContent = `${data.scoreBreakdown.reliability}%`;

  } catch (error) {
    console.error("Error drawing statistics:", error);
  }
}

function setupCharts(data) {
  const ctxCat = document.getElementById('chart-categories').getContext('2d');
  const ctxConf = document.getElementById('chart-conflicts').getContext('2d');

  // Categories Bar Chart
  charts.categories = new Chart(ctxCat, {
    type: 'bar',
    data: {
      labels: data.categoryDistribution.map(c => c.name),
      datasets: [{
        label: 'Components',
        data: data.categoryDistribution.map(c => c.count),
        backgroundColor: 'rgba(9, 132, 227, 0.6)',
        borderColor: 'rgba(0, 242, 254, 0.8)',
        borderWidth: 1.5,
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#8b9bb4', font: { size: 9 } } },
        x: { grid: { display: false }, ticks: { color: '#8b9bb4', font: { size: 9 } } }
      }
    }
  });

  // Conflicts Doughnut Chart
  charts.conflicts = new Chart(ctxConf, {
    type: 'doughnut',
    data: {
      labels: data.conflictSeverity.map(c => c.severity),
      datasets: [{
        data: data.conflictSeverity.map(c => c.count),
        backgroundColor: [
          'rgba(255, 82, 82, 0.65)',   // High
          'rgba(255, 179, 0, 0.65)',  // Med
          'rgba(9, 132, 227, 0.65)'    // Low
        ],
        borderColor: '#0c1020',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: { color: '#8b9bb4', font: { size: 9 }, boxWidth: 10 }
        }
      }
    }
  });
}

// --- AI Analyzer Page Logic ---
function initAnalyzerEvents() {
  // Input pane navigation
  const tabButtons = document.querySelectorAll('#view-analysis .tab-btn');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const type = btn.getAttribute('data-type');
      document.querySelectorAll('#view-analysis .input-pane').forEach(p => p.classList.remove('active'));
      document.getElementById(`input-pane-${type}`).classList.add('active');
    });
  });

  // Drag-and-drop file mock triggers
  const dropZone = document.getElementById('file-drop-zone');
  const fileInput = document.getElementById('real-file-input');
  
  dropZone.addEventListener('click', () => fileInput.click());
  
  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      document.getElementById('file-upload-status').textContent = `Loaded: ${e.target.files[0].name} (Ready to scan)`;
    }
  });

  // Drop effects
  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
  });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    if (e.dataTransfer.files.length > 0) {
      fileInput.files = e.dataTransfer.files;
      document.getElementById('file-upload-status').textContent = `Loaded: ${e.dataTransfer.files[0].name} (Ready to scan)`;
    }
  });

  // Run Analysis Button Action
  document.getElementById('btn-run-analysis').addEventListener('click', runProductAnalysis);
}

async function runProductAnalysis() {
  const modelText = document.getElementById('input-model-name').value;
  const consoleBox = document.getElementById('console-output');
  const resultsContainer = document.getElementById('analysis-results');
  
  consoleBox.innerHTML = '';
  resultsContainer.classList.add('hidden');
  
  // Set Active Mini Agents visual states in sidebar
  setActiveMiniAgent('mini-extraction-agent', true);

  // Call API Backend
  try {
    const response = await fetch(`${BACKEND_URL}/api/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ inputText: modelText })
    });
    const data = await response.json();
    
    // Simulate terminal logging text animation
    let logIndex = 0;
    
    function printNextLog() {
      if (logIndex < data.logs.length) {
        const line = document.createElement('div');
        line.className = 'console-line';
        
        // Agent identification logic based on log sequences
        let currentAgent = "System Agent";
        if (logIndex <= 2) {
          currentAgent = "Extraction Agent";
          setActiveMiniAgent('mini-extraction-agent', true);
        } else if (logIndex <= 4) {
          currentAgent = "Identity Agent";
          setActiveMiniAgent('mini-identity-agent', true);
        } else {
          currentAgent = "Validation Agent";
          setActiveMiniAgent('mini-validation-agent', true);
        }
        
        const timestamp = new Date().toLocaleTimeString();
        line.innerHTML = `<span class="console-line-time">[${timestamp}]</span><span class="console-line-agent">[${currentAgent}]</span>${data.logs[logIndex]}`;
        consoleBox.appendChild(line);
        consoleBox.scrollTop = consoleBox.scrollHeight;
        
        logIndex++;
        setTimeout(printNextLog, demoActive ? 300 : 500); // Speed up slightly during walkthrough demo
      } else {
        // Log stream finished: Load result cards
        setActiveMiniAgent('all', false); // turn off all flashing states
        displayAnalysisResults(data);
      }
    }
    
    printNextLog();
    
  } catch (error) {
    consoleBox.innerHTML = `<div style="color:var(--color-danger)">[ERROR] Failed to query backend analysis engine: ${error.message}</div>`;
  }
}

function displayAnalysisResults(data) {
  const resultsContainer = document.getElementById('analysis-results');
  resultsContainer.classList.remove('hidden');
  
  // Profile specs
  document.getElementById('prof-name').textContent = data.profile.name;
  document.getElementById('prof-model').textContent = data.profile.modelNumber;
  document.getElementById('prof-category').textContent = data.profile.category;
  document.getElementById('prof-power').textContent = data.profile.power;
  document.getElementById('prof-voltage').textContent = data.profile.voltage;
  document.getElementById('prof-confidence').textContent = `${data.profile.confidence}%`;
  document.getElementById('prof-confidence-bar').style.width = `${data.profile.confidence}%`;

  const statusBadge = document.getElementById('profile-status-badge');
  statusBadge.textContent = data.profile.status.toUpperCase();
  if (data.profile.status.toLowerCase() === 'active') {
    statusBadge.className = "badge active";
  } else {
    statusBadge.className = "badge discontinued";
  }

  // Matches Table
  const matchesBody = document.getElementById('matches-table-body');
  matchesBody.innerHTML = '';
  data.matches.forEach(m => {
    const row = document.createElement('tr');
    
    let scoreClass = 'match-score-high';
    if (m.score < 70) scoreClass = 'match-score-med';
    
    row.innerHTML = `
      <td>
        <strong style="color:var(--text-main); font-size:0.85rem;">${m.name}</strong><br>
        <small class="text-muted" style="font-size:0.7rem">${m.why}</small>
      </td>
      <td class="text-right ${scoreClass}">${m.score}%</td>
      <td class="text-right"><span class="badge ${m.status === 'Different Product' ? 'discontinued' : 'active'}">${m.status}</span></td>
    `;
    matchesBody.appendChild(row);
  });

  // Reasoning explain list
  const reasonList = document.getElementById('matches-reasoning-list');
  reasonList.innerHTML = '';
  data.explainWhyMatch.forEach(r => {
    const li = document.createElement('li');
    li.textContent = r;
    reasonList.appendChild(li);
  });

  // Conflicts Handler
  const conflictPanel = document.getElementById('conflict-panel');
  if (data.conflicts && data.conflicts.length > 0) {
    conflictPanel.classList.remove('hidden');
    
    const conflictBody = document.getElementById('conflict-table-body');
    conflictBody.innerHTML = '';
    
    data.conflicts.forEach(c => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td style="font-weight:600; color:var(--text-main);">${c.attribute}</td>
        <td class="conflict-highlight">${c.distributorValue}</td>
        <td>${c.websiteValue}</td>
        <td class="conflict-highlight">${c.catalogValue} (Outdated)</td>
        <td class="recommended-highlight">${c.aiRecommendation}</td>
      `;
      conflictBody.appendChild(row);
      document.getElementById('conflict-ai-explanation').textContent = c.reasoning;
    });
  } else {
    conflictPanel.classList.add('hidden');
  }

  // Smooth scroll to results
  setTimeout(() => {
    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);
}

// Helper to flash agent state dots
function setActiveMiniAgent(agentId, isRunning) {
  if (agentId === 'all') {
    document.querySelectorAll('.agent-mini-item').forEach(item => {
      item.classList.remove('active-run');
      item.querySelector('.agent-dot').className = 'agent-dot green';
    });
    return;
  }
  
  const el = document.getElementById(agentId);
  if (el) {
    if (isRunning) {
      el.classList.add('active-run');
      el.querySelector('.agent-dot').className = 'agent-dot pulse';
    } else {
      el.classList.remove('active-run');
      el.querySelector('.agent-dot').className = 'agent-dot green';
    }
  }
}

// --- Compatibility Page Logic ---
function initSelectors() {
  const selectA = document.getElementById('select-prod-a');
  const selectB = document.getElementById('select-prod-b');
  
  selectA.innerHTML = '';
  selectB.innerHTML = '';

  // Populating from client reference DB representation
  Object.keys(clientProductDB).forEach(key => {
    const p = clientProductDB[key];
    const optionA = new Option(p.name, p.id);
    const optionB = new Option(p.name, p.id);
    
    selectA.add(optionA);
    selectB.add(optionB);
  });

  // Pre-select defaults to demonstrate motor & pump
  selectA.value = 'prod-x200-a';
  selectB.value = 'prod-p300';
  
  updateQuickSpecs('A');
  updateQuickSpecs('B');
}

function initCompatibilityEvents() {
  document.getElementById('select-prod-a').addEventListener('change', () => updateQuickSpecs('A'));
  document.getElementById('select-prod-b').addEventListener('change', () => updateQuickSpecs('B'));
  document.getElementById('btn-analyze-compatibility').addEventListener('click', runCompatibilityCheck);
}

function updateQuickSpecs(slot) {
  const selectId = document.getElementById(`select-prod-${slot.toLowerCase()}`).value;
  const p = clientProductDB[selectId];
  
  if (p) {
    document.querySelector(`#quick-spec-${slot.toLowerCase()} p`).textContent = `ID: ${p.id}`;
    document.getElementById(`spec-${slot.toLowerCase()}-category`).textContent = p.category;
    document.getElementById(`spec-${slot.toLowerCase()}-power`).textContent = p.power;
    document.getElementById(`spec-${slot.toLowerCase()}-voltage`).textContent = p.voltage;
    document.getElementById(`spec-${slot.toLowerCase()}-shaft`).textContent = p.shaft;
  }
}

async function runCompatibilityCheck() {
  const idA = document.getElementById('select-prod-a').value;
  const idB = document.getElementById('select-prod-b').value;
  const resultsBox = document.getElementById('compatibility-results');
  
  setActiveMiniAgent('mini-compatibility-agent', true);

  try {
    const response = await fetch(`${BACKEND_URL}/api/compare`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productAId: idA, productBId: idB })
    });
    const data = await response.json();
    
    setActiveMiniAgent('all', false);

    // Populate compatibility score
    const scoreVal = data.score;
    document.getElementById('comp-score-num').textContent = `${scoreVal}%`;
    
    // Verdict string classes
    const verdictEl = document.getElementById('comp-verdict');
    verdictEl.textContent = scoreVal >= 85 ? "Compatible" : (scoreVal >= 70 ? "Adapter Required" : "Incompatible");
    
    // Radial gauge offset calculations (2 * PI * r = 2 * 3.14 * 45 = 282.6)
    const offset = 282.6 - (scoreVal / 100) * 282.6;
    const gaugeFill = document.getElementById('comp-gauge-fill');
    gaugeFill.style.strokeDashoffset = offset;
    
    if (scoreVal >= 85) {
      gaugeFill.style.stroke = 'var(--color-accent)';
      document.getElementById('comp-score-num').style.color = 'var(--color-accent)';
    } else if (scoreVal >= 70) {
      gaugeFill.style.stroke = 'var(--color-warning)';
      document.getElementById('comp-score-num').style.color = 'var(--color-warning)';
    } else {
      gaugeFill.style.stroke = 'var(--color-danger)';
      document.getElementById('comp-score-num').style.color = 'var(--color-danger)';
    }

    // List details checklist
    const checklistBox = document.getElementById('comp-checklist-container');
    checklistBox.innerHTML = '';
    
    data.matches.forEach(m => {
      const item = document.createElement('div');
      item.className = 'check-item';
      item.innerHTML = `<span class="check-icon-compat">✓</span><span class="check-item-desc"><strong class="check-item-title">${m.spec}:</strong>${m.detail}</span>`;
      checklistBox.appendChild(item);
    });

    data.attentions.forEach(a => {
      const item = document.createElement('div');
      item.className = 'check-item';
      item.innerHTML = `<span class="check-icon-attention">⚠</span><span class="check-item-desc"><strong class="check-item-title">${a.spec}:</strong>${a.detail}</span>`;
      checklistBox.appendChild(item);
    });

    // Populate diagram boxes
    document.getElementById('diag-a-name').textContent = data.productA.name;
    document.getElementById('diag-a-spec').textContent = `${data.productA.frame || 'Standard Frame'} / Shaft: ${data.productA.shaftDiameter || 'N/A'}`;
    
    document.getElementById('diag-b-name').textContent = data.productB.name;
    document.getElementById('diag-b-spec').textContent = `${data.productB.frame || 'Standard Flange'} / Shaft: ${data.productB.shaftDiameter || 'N/A'}`;
    
    // Adapter coupling box text
    const adapterBox = document.getElementById('diag-adapter-box');
    if (data.connectionData.connectorType.includes("Adapter") || data.connectionData.connectorType.includes("Plate")) {
      adapterBox.style.display = 'block';
      document.getElementById('diag-adapter-name').textContent = data.connectionData.connectorType;
      adapterBox.style.borderColor = 'var(--color-warning)';
      adapterBox.style.boxShadow = 'var(--glow-warning)';
    } else {
      adapterBox.style.display = 'block';
      document.getElementById('diag-adapter-name').textContent = "Direct Shaft Fitting";
      adapterBox.style.borderColor = 'var(--color-accent)';
      adapterBox.style.boxShadow = 'var(--glow-accent)';
    }

    document.getElementById('comp-recommendation-text').textContent = `“${data.recommendation}”`;

    // Show output view
    resultsBox.classList.remove('hidden');
    
    setTimeout(() => {
      resultsBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);

  } catch (error) {
    console.error("Error analyzing compatibility:", error);
  }
}

// --- Replacement Engine Page Logic ---
function initReplacementEvents() {
  document.getElementById('btn-search-replacement').addEventListener('click', runReplacementSearch);
}

function setObsoleteField(model) {
  document.getElementById('search-obsolete-model').value = model;
  runReplacementSearch();
}

async function runReplacementSearch() {
  const modelText = document.getElementById('search-obsolete-model').value;
  const resultsBox = document.getElementById('replacement-results');
  
  setActiveMiniAgent('mini-replacement-agent', true);

  try {
    const response = await fetch(`${BACKEND_URL}/api/replacement`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ obsoleteModel: modelText })
    });
    const data = await response.json();

    setActiveMiniAgent('all', false);

    // Populate recommendation headers
    document.getElementById('rec-model-name').textContent = data.replacementProduct.modelNumber;
    document.getElementById('rec-full-name').textContent = data.replacementProduct.name;
    document.getElementById('rec-match-score').textContent = `${data.matchScore}%`;
    document.getElementById('rep-label-old').textContent = data.obsoleteProduct.modelNumber;
    document.getElementById('rep-label-new').textContent = data.replacementProduct.modelNumber;

    // Spec side-by-side comparisons
    const tableBody = document.getElementById('replacement-table-body');
    tableBody.innerHTML = '';
    
    data.specsComparison.forEach(spec => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td style="font-weight:600; color:var(--text-main);">${spec.spec}</td>
        <td>${spec.oldVal}</td>
        <td style="color:var(--color-cyan); font-weight: 500">${spec.newVal}</td>
        <td>
          <span style="color: ${spec.match ? 'var(--color-accent)' : 'var(--color-warning)'}">
            ${spec.match ? '✓ Matching footprint' : '⚠ Action required'}
          </span><br>
          <small class="text-muted" style="font-size:0.7rem">${spec.note}</small>
        </td>
      `;
      tableBody.appendChild(row);
    });

    // Populate integration Warnings box
    const warningBox = document.getElementById('replacement-warnings-container');
    warningBox.innerHTML = '';
    
    if (data.warnings && data.warnings.length > 0) {
      warningBox.style.display = 'flex';
      data.warnings.forEach(w => {
        const p = document.createElement('p');
        p.textContent = w;
        warningBox.appendChild(p);
      });
    } else {
      warningBox.style.display = 'none';
    }

    // Explain prompt reasoning text
    document.getElementById('replacement-ai-explanation').textContent = data.aiExplanation;

    resultsBox.classList.remove('hidden');

    setTimeout(() => {
      resultsBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);

  } catch (error) {
    console.error("Error drawing obsolete mapping profiles:", error);
  }
}

// --- Architecture View Pulsing Lines ---
function animateArchitectureNodes() {
  // Toggle pulsing flow arrows and SVG path highlights on layer activation
  document.querySelectorAll('.arch-connector-svg line').forEach((line, idx) => {
    // Staggered trigger animation sequence
    setTimeout(() => {
      line.classList.add('active');
    }, idx * 150);
  });
}

// --- Hackathon Walkthrough Demo Runner ---
function initDemoWalkthrough() {
  document.getElementById('btn-start-demo').addEventListener('click', startWalkthrough);
  document.getElementById('btn-view-demo-landing').addEventListener('click', startWalkthrough);
  document.getElementById('btn-close-demo').addEventListener('click', stopWalkthrough);
  document.getElementById('btn-next-demo').addEventListener('click', nextDemoStep);
  document.getElementById('btn-prev-demo').addEventListener('click', prevDemoStep);
}

async function startWalkthrough() {
  demoActive = true;
  demoStep = 1;
  
  // Show controller bar
  document.getElementById('demo-controller').classList.remove('hidden');
  
  // Jump to step logic
  executeWalkthroughStep();
}

function stopWalkthrough() {
  demoActive = false;
  document.getElementById('demo-controller').classList.add('hidden');
  
  // Clean highlights
  clearDemoGlows();
}

async function executeWalkthroughStep() {
  const steps = [
    {
      title: "Step 1: Scan Incomplete Specs",
      desc: "Analyze input sheet details for model 'X200-A' using AI Extraction. Look at the flashing sidebar agent lights.",
      tab: "analysis",
      action: async () => {
        document.getElementById('input-model-name').value = "X200-A";
        switchTab('analysis');
        highlightElement('input-pane-text', 'cyan');
        await runProductAnalysis();
      }
    },
    {
      title: "Step 2: Review Duplicate Detection",
      desc: "Our Product Identity Agent matches the scanned info against existing inventory and outputs scoring values.",
      tab: "analysis",
      action: () => {
        switchTab('analysis');
        highlightElement('matches-table-body', 'cyan');
        highlightElement('mini-identity-agent', 'cyan');
      }
    },
    {
      title: "Step 3: Analyze Specification Conflicts",
      desc: "Validation Agent spots conflict between Distributor (2 HP) and legacy catalog sheets (1.5 HP). AI recommends 2 HP.",
      tab: "analysis",
      action: () => {
        switchTab('analysis');
        highlightElement('conflict-panel', 'amber');
        highlightElement('mini-validation-agent', 'cyan');
      }
    },
    {
      title: "Step 4: Test Component Compatibility",
      desc: "Compare Motor X200-A with Water Pump P300. Meter shows 87% compatibility. Adapter for 1/2\" to 5/8\" shaft is flagged.",
      tab: "compatibility",
      action: async () => {
        switchTab('compatibility');
        document.getElementById('select-prod-a').value = 'prod-x200-a';
        document.getElementById('select-prod-b').value = 'prod-p300';
        updateQuickSpecs('A');
        updateQuickSpecs('B');
        highlightElement('card-product-a', 'cyan');
        highlightElement('card-product-b', 'cyan');
        await runCompatibilityCheck();
        highlightElement('compatibility-results', 'cyan');
      }
    },
    {
      title: "Step 5: obsolete Retrofit succession",
      desc: "Discovered discontinued legacy motor ABC-100. AI searches inventory and selects XYZ-200 replacement (94% fit).",
      tab: "replacement",
      action: async () => {
        switchTab('replacement');
        document.getElementById('search-obsolete-model').value = "ABC-100";
        highlightElement('search-obsolete-model', 'cyan');
        await runReplacementSearch();
        highlightElement('replacement-results', 'cyan');
      }
    },
    {
      title: "Step 6: Dashboard Audit verification",
      desc: "Dashboard scores update. Verified product database record matches, reliability stats and conflict distribution.",
      tab: "dashboard",
      action: () => {
        switchTab('dashboard');
        highlightElement('view-dashboard', 'cyan');
      }
    }
  ];

  const current = steps[demoStep - 1];
  if (!current) return;

  // Update UI panel details
  document.getElementById('demo-step-title').textContent = current.title;
  document.getElementById('demo-step-desc').textContent = current.desc;
  document.getElementById('demo-step-indicator').textContent = `Step ${demoStep} of 6`;
  document.getElementById('demo-progress-fill').style.width = `${(demoStep / 6) * 100}%`;
  
  // Set controls states
  document.getElementById('btn-prev-demo').disabled = demoStep === 1;
  document.getElementById('btn-next-demo').textContent = demoStep === 6 ? "Finish Walkthrough" : "Next Step";

  // Clean old targets
  clearDemoGlows();

  // Run async action
  await current.action();
}

function nextDemoStep() {
  if (demoStep === 6) {
    stopWalkthrough();
  } else {
    demoStep++;
    executeWalkthroughStep();
  }
}

function prevDemoStep() {
  if (demoStep > 1) {
    demoStep--;
    executeWalkthroughStep();
  }
}

// Visual highlighting helpers
function highlightElement(id, color) {
  const el = document.getElementById(id);
  if (el) {
    const className = color === 'amber' ? 'demo-target-glow-amber' : 'demo-target-glow';
    el.classList.add(className);
    
    // Automatically center view on the highlights
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function clearDemoGlows() {
  document.querySelectorAll('.demo-target-glow, .demo-target-glow-amber').forEach(el => {
    el.classList.remove('demo-target-glow');
    el.classList.remove('demo-target-glow-amber');
  });
}
