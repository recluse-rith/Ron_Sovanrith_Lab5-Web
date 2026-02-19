const API_BASE = "https://corsproxy.io/?https://cambo-gazetteer.manethpak.dev/api/v1";
const levels = ['province', 'district', 'commune', 'village'];
const selects = {};

levels.forEach(lvl => {
    selects[lvl] = document.getElementById(lvl);
    selects[lvl].innerHTML = `<option value="" disabled selected>Select ${lvl}</option>`;
});

async function load(lvlIdx, parentId = '') {
    const lvl = levels[lvlIdx];
    const el = selects[lvl];
    const query = parentId ? `?${levels[lvlIdx - 1]}=${parentId}` : '';
    
    try {
        const res = await fetch(`${API_BASE}/${lvl}s${query}`);
        const json = await res.json();
        
        el.innerHTML = `<option value="" disabled selected>Select ${lvl}</option>`;
        
        json.data.forEach(item => {
            // Check all possible Khmer name keys used by the API
            const khmer = item.name_kh || item.name_km || "មិនមានឈ្មោះ";
            const english = item.name_en || "N/A";
            const val = item.id || item.code;
            
            el.add(new Option(`${english} (${khmer})`, val));
        });
        el.disabled = false;
    } catch (e) { 
        console.error(e); 
    }
}

levels.forEach((lvl, i) => {
    if (i === levels.length - 1) return; 

    selects[lvl].onchange = (e) => {
        for (let j = i + 1; j < levels.length; j++) {
            selects[levels[j]].innerHTML = `<option value="" disabled selected>Select ${levels[j]}</option>`;
            selects[levels[j]].disabled = true;
        }
        load(i + 1, e.target.value);
    };
});

document.getElementById('resetBtn').onclick = () => {
    levels.slice(1).forEach(lvl => {
        selects[lvl].innerHTML = `<option value="" disabled selected>Select ${lvl}</option>`;
        selects[lvl].disabled = true;
    });
};

load(0);