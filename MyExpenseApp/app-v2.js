         let editingTxId = null;
        function formatDateSuffix(n) {
    if (n >= 11 && n <= 13) return n + "th";
    switch (n % 10) {
        case 1: return n + "st";
        case 2: return n + "nd";
        case 3: return n + "rd";
        default: return n + "th";
    }
}

        function secureSave(key, obj) {
    localStorage.setItem(key, btoa(JSON.stringify(obj)));
}
function secureLoad(key) {
    const d = localStorage.getItem(key);
    return d ? JSON.parse(atob(d)) : null;
}
function toggleSettingsCC() {
    const has = document.getElementById('edit-has-cc').value === 'yes';
    appData.hasCC = has;

    document.getElementById('settings-cc-section').style.display = has ? 'block' : 'none';

    if (!has) {
        // CC turned OFF
        appData.ccLimit = 0;
        appData.ccUsed = 0;
        appData.billDate = 1;
        appData.transactions = appData.transactions.filter(t => t.mode !== 'cc');
    } else {
        // CC turned ON (safe default)
        if (!appData.billDate) appData.billDate = 1;
    }

    saveData();
        renderDashboard();

    if (!has) {
        document.getElementById('new-mode').value = 'cash';
    }
}


        // --- TRANSLATIONS (English vs Devanagari Hindi) ---
        const LANG = {
            en: {
                hero_sub: "Master your money. Stop guessing where your salary went. Build financial independence with discipline.",
                feat_1_t: "100% Private", feat_1_d: "Your data stays on this device. No servers, no tracking.",
                feat_2_t: "Smart Alerts", feat_2_d: "Get warned before you run out of budget.",
                feat_3_t: "Analytics", feat_3_d: "Visual reports to understand your spending habits.",
                btn_start: "Get Started →",
                nav_dash: "Dashboard", nav_anal: "Analytics", nav_set: "Settings", nav_man: "User Manual",
                head_sub: "Financial Overview",
                btn_add: "Record New Expense",
                card_net: "Net Available (Cash+Bank)",
                card_bud: "Monthly Budget Used",
                card_cc: "Credit Card Usage",
                txt_due: "Due Date:",
                rec_tx: "Recent Transactions",
                brk_title: "Expense Breakdown",
                set_title: "Settings",
                lbl_up_bud: "Update Budget Limit", lbl_up_cash: "Update Cash/Bank", lbl_up_cc: "Credit Card Limit",
                btn_save_chg: "Save Changes", btn_reset: "Reset Entire App",
                mod_add_ti: "💸 Add Expense", lbl_amt: "Amount", lbl_desc: "Description", lbl_mode: "Payment Mode",
                btn_save_exp: "Save Expense",
                man_t: "📘 User Manual",
                man_h1: "What is this app?", man_p1: "FinTrack Pro is a personal expense manager designed to help students and professionals track their daily spending.",
                man_h2: "How to use?",
                
                // Placeholders & Alerts
                ph_name: "Ex: John Doe", ph_money: "Current money", ph_desc: "Momos, Recharge...",
                alert_50: "ℹ️ 50% Budget Used.", alert_90: "⚠️ 90% Threshold Reached!", alert_100: "⚠️ Limit Exceeded!",
                msg_saved: "Settings Saved!", msg_reset: "Are you sure? All data will be deleted."
            },
            hi: {
                hero_sub: "अपने पैसे पर नियंत्रण रखें। जानें कि आपकी सैलरी कहां गई। अनुशासन के साथ आर्थिक स्वतंत्रता बनाएं।",
                feat_1_t: "100% निजी (Private)", feat_1_d: "आपका डेटा सिर्फ इसी डिवाइस पर रहता है। कोई ट्रैकिंग नहीं।",
                feat_2_t: "स्मार्ट अलर्ट", feat_2_d: "बजट खत्म होने से पहले चेतावनी प्राप्त करें।",
                feat_3_t: "विश्लेषण (Analytics)", feat_3_d: "अपने खर्च करने की आदतों को समझने के लिए विजुअल रिपोर्ट देखें।",
                btn_start: "शुरू करें →",
                nav_dash: "डैशबोर्ड", nav_anal: "विश्लेषण", nav_set: "सेटिंग्स", nav_man: "यूज़र मैनुअल",
                head_sub: "वित्तीय सारांश",
                btn_add: "नया खर्च जोड़ें",
                card_net: "कुल उपलब्ध राशि (Cash+Bank)",
                card_bud: "मासिक बजट उपयोग",
                card_cc: "क्रेडिट कार्ड उपयोग",
                txt_due: "बिल की तारीख:",
                rec_tx: "हालिया लेनदेन",
                brk_title: "खर्च का विवरण",
                set_title: "सेटिंग्स",
                lbl_up_bud: "बजट सीमा अपडेट करें", lbl_up_cash: "कैश/बैंक बैलेंस अपडेट करें", lbl_up_cc: "क्रेडिट कार्ड सीमा अपडेट करें",
                btn_save_chg: "बदलाव सेव करें", btn_reset: "पूरा ऐप रीसेट करें",
                mod_add_ti: "💸 खर्च जोड़ें", lbl_amt: "राशि (₹)", lbl_desc: "विवरण", lbl_mode: "भुगतान का तरीका",
                btn_save_exp: "खर्च सेव करें",
                man_t: "📘 यूज़र मैनुअल",
                man_h1: "यह ऐप क्या है?", man_p1: "FinTrack Pro एक पर्सनल खर्च मैनेजर है जो छात्रों और पेशेवरों को उनके दैनिक खर्चों को ट्रैक करने में मदद करता है।",
                man_h2: "कैसे इस्तेमाल करें?",
                
                // Placeholders & Alerts
                ph_name: "उदा: निखिल", ph_money: "अभी पास में कितने हैं?", ph_desc: "मोमोज, रिचार्ज, आदि...",
                alert_50: "ℹ️ 50% बजट उपयोग हो गया।", alert_90: "⚠️ 90% सीमा पार! ध्यान दें।", alert_100: "⚠️ सीमा पार हो गई!",
                msg_saved: "सेटिंग्स सेव हो गईं!", msg_reset: "क्या आप सुनिश्चित हैं? सारा डेटा हटा दिया जाएगा।"
            }
        };

        // --- DATA STRUCTURE ---
        let appData = {
            setupDone: false,
            landingSeen: false,
            name: "User",
            budget: 0,
            cash: 0,
            hasCC: false,
            ccLimit: 0,
            ccUsed: 0,
            billDate: 1,
            transactions: [],
            theme: 'light',
            language: 'en', // Default English
            lastLoginMonth: new Date().getMonth()
        };

        // --- INIT ---
        window.onload = function() {
           const saved = secureLoad('finTrackProV6'); // Keep V6 to retain user data
            if(saved) {
                appData = saved;
                if(!appData.landingSeen) {
                    document.getElementById('landing-page').style.display = 'flex';
                } else if (!appData.setupDone) {
                    document.getElementById('setup-modal').classList.add('active');
                } else {
                    checkMonthlyProgress();
                    initApp();
                                   }
            } else {
                document.getElementById('landing-page').style.display = 'flex';
            }
            // Apply saved language immediately
            renderLanguage(); 
        };

        function saveData() {
    secureSave('finTrackProV6', appData);
}
        // --- LANGUAGE LOGIC ---
        function toggleLanguage() {
            appData.language = appData.language === 'en' ? 'hi' : 'en';
            saveData();
            renderLanguage();
            renderDashboard(); // Re-render logic texts (alerts)
        }

        function renderLanguage() {
            const t = LANG[appData.language];
            const isHi = appData.language === 'hi';
            
            // Indicator
            document.getElementById('lang-ind').innerText = isHi ? "HI" : "EN";

            // Landing
            document.getElementById('hero-sub').innerText = t.hero_sub;
            document.getElementById('feat-1-title').innerText = t.feat_1_t; document.getElementById('feat-1-desc').innerText = t.feat_1_d;
            document.getElementById('feat-2-title').innerText = t.feat_2_t; document.getElementById('feat-2-desc').innerText = t.feat_2_d;
            document.getElementById('feat-3-title').innerText = t.feat_3_t; document.getElementById('feat-3-desc').innerText = t.feat_3_d;
            document.getElementById('btn-start').innerText = t.btn_start;

            // Sidebar
            const navs = document.querySelectorAll('.nav-text');
            navs[0].innerText = t.nav_dash; navs[1].innerText = t.nav_anal; navs[2].innerText = t.nav_set; navs[3].innerText = t.nav_man;

            // Dashboard
            document.getElementById('header-subtitle').innerText = t.head_sub;
            document.getElementById('btn-main-add').innerHTML = `<i class="fas fa-plus-circle"></i> ${t.btn_add}`;
            document.getElementById('card-net-title').innerText = t.card_net;
            document.getElementById('card-bud-title').innerText = t.card_bud;
            document.getElementById('card-cc-title').innerText = t.card_cc;
            document.getElementById('txt-due').innerText = t.txt_due;
            document.getElementById('title-recent').innerText = t.rec_tx;

            // Analytics & Settings
            document.getElementById('title-breakdown').innerText = t.brk_title;
            document.getElementById('title-settings').innerText = t.set_title;
            document.getElementById('lbl-up-bud').innerText = t.lbl_up_bud;
            document.getElementById('lbl-up-cash').innerText = t.lbl_up_cash;
            document.getElementById('lbl-up-cc').innerText = t.lbl_up_cc;
            document.getElementById('btn-save-changes').innerText = t.btn_save_chg;
            document.getElementById('btn-reset').innerText = t.btn_reset;

            // Modal Add
            document.getElementById('title-add-exp').innerText = t.mod_add_ti;
            document.getElementById('lbl-amt').innerText = t.lbl_amt;
            document.getElementById('lbl-desc').innerText = t.lbl_desc;
            document.getElementById('lbl-mode').innerText = t.lbl_mode;
            document.getElementById('btn-save-exp').innerText = t.btn_save_exp;
            
            // Manual
            document.getElementById('man-title').innerText = t.man_t;
            document.getElementById('man-h1').innerText = t.man_h1; document.getElementById('man-p1').innerText = t.man_p1;
            document.getElementById('man-h2').innerText = t.man_h2;

            // Placeholders
            document.getElementById('setup-name').placeholder = t.ph_name;
            document.getElementById('new-desc').placeholder = t.ph_desc;
        }

        function enterApp() {
            appData.landingSeen = true;
            saveData();
            document.getElementById('landing-page').style.display = 'none';
            if(!appData.setupDone) {
                document.getElementById('setup-modal').classList.add('active');
            } else {
                initApp();
            }
        }

        // --- SETUP LOGIC ---
        function toggleSetupCC() {
            const val = document.getElementById('setup-has-cc').value;
            document.getElementById('setup-cc-section').style.display = (val === 'yes') ? 'block' : 'none';
        }

        function completeSetup() {
            // Fresh start on setup
appData.transactions = [];
appData.ccUsed = 0;

            const name = document.getElementById('setup-name').value;
           let cash = Math.abs(parseFloat(document.getElementById('setup-cash').value));
let budget = Math.abs(parseFloat(document.getElementById('setup-budget').value));

            
            if(!name || isNaN(cash) || isNaN(budget)) { alert("Please fill all details!"); return; }

            appData.name = name;
            appData.cash = cash;
            appData.budget = budget;
            appData.hasCC = document.getElementById('setup-has-cc').value === 'yes';

            if(appData.hasCC) {
    appData.ccLimit = Math.abs(parseFloat(document.getElementById('setup-cc-limit').value)) || 0;
    let bd = Math.abs(parseInt(document.getElementById('setup-bill-date').value));
    appData.billDate = (bd >= 1 && bd <= 31) ? bd : 1;
} else {
    // 🔥 IMPORTANT RESET when CC = NO
    appData.ccLimit = 0;
    appData.ccUsed = 0;
    appData.billDate = 1;

    // Remove CC transactions if any old data exists
    appData.transactions = appData.transactions.filter(t => t.mode !== 'cc');
}


            appData.setupDone = true;
            saveData();
            document.getElementById('setup-modal').classList.remove('active');
            initApp();
        }

        // --- MAIN APP RENDER ---
        function initApp() {
            applyTheme();
            renderDashboard();
            
            if(window.innerWidth <= 768) {
                document.getElementById('mobile-footer').style.display = 'block';
            }

            document.getElementById('edit-budget').value = appData.budget;
            document.getElementById('edit-cash').value = appData.cash;
            if(appData.hasCC) document.getElementById('edit-cc-limit').value = appData.ccLimit;
            const ccToggle = document.getElementById('edit-has-cc');
            if(appData.hasCC) {
    document.getElementById('edit-cc-limit').value = appData.ccLimit;
    document.getElementById('edit-bill-date').value = appData.billDate;
}
if (ccToggle) {
    ccToggle.value = appData.hasCC ? 'yes' : 'no';
    document.getElementById('settings-cc-section').style.display =
        appData.hasCC ? 'block' : 'none';
}

        }

        function renderDashboard() {
            const t = LANG[appData.language];
            document.getElementById('welcome-msg').innerText = `Hi ${appData.name}`;
            document.getElementById('disp-cash').innerText = `₹ ${appData.cash}`;
            
            const currentMonth = new Date().getMonth();
            const spentThisMonth = appData.transactions.reduce((acc, t) => {
                return (new Date(t.timestamp).getMonth() === currentMonth) ? acc + t.amount : acc;
            }, 0);

            document.getElementById('disp-budget-used').innerText = `₹ ${spentThisMonth}`;
            document.getElementById('disp-budget-limit').innerText = `/ ${appData.budget}`;
            
            const bPct = appData.budget > 0 
    ? (spentThisMonth / appData.budget) * 100 
    : 0;
            const bBar = document.getElementById('bar-budget');
            const warnEl = document.getElementById('budget-warning');
            
            bBar.style.width = `${Math.min(bPct, 100)}%`;
            
            if(bPct >= 100) {
                bBar.style.background = 'var(--danger)';
                warnEl.style.display = 'block';
                warnEl.style.color = 'var(--danger)';
                warnEl.innerText = t.alert_100;
            } else if(bPct >= 90) {
                bBar.style.background = 'var(--danger)';
                warnEl.style.display = 'block';
                warnEl.style.color = 'var(--danger)';
                warnEl.innerText = t.alert_90;
            } else if(bPct >= 50) {
                bBar.style.background = 'orange';
                warnEl.style.display = 'block';
                warnEl.style.color = 'orange';
                warnEl.innerText = t.alert_50;
            } else {
                bBar.style.background = 'var(--primary)';
                warnEl.style.display = 'none';
            }

            if(appData.hasCC) {
                document.getElementById('card-cc-display').style.display = 'block';
                document.getElementById('disp-cc-used').innerText = `₹ ${appData.ccUsed}`;
                document.getElementById('disp-cc-limit').innerText = `/ ${appData.ccLimit}`;
                document.getElementById('disp-bill-date').innerText =
    formatDateSuffix(appData.billDate);

                
                const ccPct = appData.ccLimit > 0
    ? Math.min((appData.ccUsed / appData.ccLimit) * 100, 100)
    : 0;
                document.getElementById('bar-cc').style.width = `${ccPct}%`;
            } else {
                document.getElementById('card-cc-display').style.display = 'none';
               document.getElementById('new-mode').value = 'cash';

            }

            const list = document.getElementById('tx-list');
            list.innerHTML = '';
            appData.transactions.slice(0, 10).forEach(t => {
                const li = document.createElement('li');
                li.className = 'tx-item';
                li.innerHTML = `
                    <div>
                        <strong>${t.desc}</strong>
                        <span class="time-tag">${t.time}</span><br>
                        <small style="color:var(--text-sec)">${t.date} • ${t.mode.toUpperCase()}</small>
                    </div>
                    <div style="font-weight:bold; color:var(--danger)">
    ₹${t.amount}
    <i class="fas fa-edit" style="margin-left:10px; cursor:pointer;"
   onclick="editTx(${t.id})"></i>
<i class="fas fa-trash" style="margin-left:10px; cursor:pointer;"
   onclick="deleteTx(${t.id})"></i>

</div>
                `;
                list.appendChild(li);
            });
            
            renderChart(spentThisMonth);
        }

        // --- ADD EXPENSE ---
        function openAddModal() {
    document.getElementById('add-modal').classList.add('active');
    document.getElementById('expense-alert').style.display = 'none';
    document.getElementById('btn-emergency').style.display = 'none';

    // Hide CC option if user has no CC
    const modeSelect = document.getElementById('new-mode');
    if(!appData.hasCC) {
        modeSelect.value = 'cash';
        modeSelect.querySelector('option[value="cc"]').style.display = 'none';
    } else {
        modeSelect.querySelector('option[value="cc"]').style.display = 'block';
    }
}

        function closeAddModal() { document.getElementById('add-modal').classList.remove('active'); }

        function saveExpense(force) {
           let wasEditing = false;
if(editingTxId) {
    deleteTx(editingTxId);
    editingTxId = null;
    wasEditing = true;
}

            let amt = parseFloat(document.getElementById('new-amount').value);
            const desc = document.getElementById('new-desc').value;
            const mode = document.getElementById('new-mode').value;

            if(isNaN(amt) || !desc) { alert("Please enter valid amount and description!"); return; }
            
            // Ensure positive number logic
            amt = Math.abs(amt); 

            const currentMonth = new Date().getMonth();
            const spent = appData.transactions.reduce((acc, t) => (new Date(t.timestamp).getMonth() === currentMonth) ? acc + t.amount : acc, 0);
            
            if(!force) {
                if((spent + amt) > appData.budget) {
                    showWarning("🛑 Budget Exceeded! Are you sure?");
                    return;
                }
                if((spent + amt) > (appData.budget * 0.9)) {
                    showWarning("⚠️ 90% Limit Cross! Save anyway?");
                    return;
                }
            }

            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true });

           
// ❌ Cash negative hone se roko
if(mode === 'cash' && appData.cash < amt && !force) {
    showWarning("❌ Not enough cash available!");
    return;
}
 const tx = {
                id: Date.now(),
                timestamp: Date.now(),
                date: now.toLocaleDateString(),
                time: timeString,
                amount: amt,
                desc: desc,
                mode: mode
            };

            appData.transactions.unshift(tx);
            
            if(mode === 'cc') appData.ccUsed += amt;
            else appData.cash -= amt;

            saveData();
            closeAddModal();
            document.getElementById('new-amount').value = '';
            document.getElementById('new-desc').value = '';
            renderDashboard();
        }
        function deleteTx(id) {
    const index = appData.transactions.findIndex(t => t.id === id);
    if(index === -1) return;

    const tx = appData.transactions[index];
    if(tx.mode === 'cc') appData.ccUsed -= tx.amount;
    else appData.cash += tx.amount;

    appData.transactions.splice(index, 1);
    saveData();
    renderDashboard();
}
function editTx(id) {
    const tx = appData.transactions.find(t => t.id === id);
    if(!tx) return;

    editingTxId = id;

    document.getElementById('new-amount').value = tx.amount;
    document.getElementById('new-desc').value = tx.desc;
    document.getElementById('new-mode').value = tx.mode;

    openAddModal();
}
        function showWarning(msg) {
            const alertBox = document.getElementById('expense-alert');
            alertBox.innerText = msg;
            alertBox.style.display = 'block';
            document.getElementById('btn-emergency').style.display = 'inline-block';
        }

        function updateProfile() {
           appData.budget = Math.abs(parseFloat(document.getElementById('edit-budget').value)) || appData.budget;
appData.cash = Math.abs(parseFloat(document.getElementById('edit-cash').value)) || appData.cash;

            if(appData.hasCC) appData.ccLimit = parseFloat(document.getElementById('edit-cc-limit').value) || appData.ccLimit;
            if(appData.hasCC) {
    const bd = parseInt(document.getElementById('edit-bill-date').value);
    appData.billDate = (bd >= 1 && bd <= 31) ? bd : appData.billDate;
}

            saveData();
            alert(LANG[appData.language].msg_saved);
            renderDashboard();
        }

        function fullReset() {
            if(confirm(LANG[appData.language].msg_reset)) {
                localStorage.removeItem('finTrackProV6');
                location.reload();
            }
        }

        function checkMonthlyProgress() {
    const today = new Date();
    if(appData.hasCC && today.getDate() === Number(appData.billDate) && appData.ccUsed > 0) {
        alert("⚠️ Credit Card bill due today!");
    }
}


        function showTab(tabId) {
            ['dashboard', 'analytics', 'settings'].forEach(t => document.getElementById('tab-'+t).style.display = 'none');
            document.getElementById('tab-'+tabId).style.display = 'block';
            
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            document.querySelectorAll('.m-item').forEach(n => n.classList.remove('active'));
            
            if(tabId === 'dashboard') {
                if(document.getElementById('nav-dash')) document.getElementById('nav-dash').classList.add('active');
            } else if(tabId === 'analytics') {
                if(document.getElementById('nav-analytics')) document.getElementById('nav-analytics').classList.add('active');
            } else if (tabId === 'settings') {
                if(document.getElementById('nav-settings')) document.getElementById('nav-settings').classList.add('active');
            }
        }

        function toggleTheme() {
            appData.theme = appData.theme === 'light' ? 'dark' : 'light';
            saveData();
            applyTheme();
        }
        function applyTheme() {
            if(appData.theme === 'dark') {
                document.body.classList.add('dark-mode');
                document.getElementById('theme-icon').classList.remove('fa-moon');
                document.getElementById('theme-icon').classList.add('fa-sun');
            } else {
                document.body.classList.remove('dark-mode');
                document.getElementById('theme-icon').classList.remove('fa-sun');
                document.getElementById('theme-icon').classList.add('fa-moon');
            }
        }

        function renderChart(totalSpent) {
            if(!appData.transactions.length) return;
            let cc = 0, cash = 0;
            appData.transactions.forEach(t => {
                if(new Date(t.timestamp).getMonth() === new Date().getMonth()) {
                    t.mode === 'cc' ? cc += t.amount : cash += t.amount;
                }
            });
            const total = cc + cash;
            
            if(total === 0) return;

            const ccDeg = (cc / total) * 360;
            const chart = document.getElementById('pie-chart');
            chart.style.background = `conic-gradient(orange 0deg ${ccDeg}deg, var(--primary) ${ccDeg}deg 360deg)`;
            document.getElementById('pie-text').innerText = `₹${total}`;
            
            document.getElementById('pie-legend').innerHTML = `
                <div style="font-size:0.8rem"><span style="color:orange">●</span> CC (${Math.round(cc/total*100)}%)</div>
                <div style="font-size:0.8rem"><span style="color:var(--primary)">●</span> Cash (${Math.round(cash/total*100)}%)</div>
            `;
        }
    