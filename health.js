const CONDITIONS = [
{
id: 'common_cold',
name: 'Common Cold',
symptoms: ['runny nose', 'sneezing', 'sore throat', 'cough', 'mild fever'],
precautions: ['Rest and hydrate', 'Use saline nasal drops', 'Avoid close contact with others', 'Wash hands frequently'],
medicines: ['Paracetamol (for fever/pain) — OTC example', 'Oral decongestant (e.g., pseudoephedrine) — follow label', 'Cough syrup for symptomatic relief']
},{
id: 'influenza',
name: 'Influenza (Flu)',
symptoms: ['high fever', 'chills', 'muscle aches', 'cough', 'fatigue', 'headache'],
precautions: ['Stay home if sick', 'Drink fluids', 'get medical care if breathing difficulty', 'annual flu vaccine recommended'],
medicines: ['Antiviral medications (prescription) — see doctor', 'Paracetamol/ibuprofen for fever — OTC examples']
},
{
id: 'migraine',
name: 'Migraine',
symptoms: ['one-sided headache','throbbing pain','photophobia','nausea'],
precautions: ['Rest in a dark room', 'Identify and avoid triggers','stay hydrated'],
medicines: ['NSAIDs (ibuprofen) or acetaminophen for mild attacks','Triptans (prescription) — see neurologist']
},
{
id: 'allergic_rhinitis',
name: 'Allergic Rhinitis / Hay Fever',
symptoms: ['sneezing','runny nose','itchy eyes','congestion'],
precautions: ['Avoid allergens','use air filters','shower after being outdoors'],
medicines: ['Antihistamines (cetirizine/loratadine) — OTC examples','Nasal corticosteroid sprays (prescription/OTC brand dependent)']
},
{
id: 'hypertension',
name: 'Hypertension (High Blood Pressure)',
symptoms: ['headache', 'shortness of breath', 'nosebleeds', 'dizziness', 'chest pain'],
precautions: ['Regular BP monitoring', 'Reduce salt intake', 'Exercise regularly', 'Manage stress'],
medicines: ['ACE inhibitors', 'Beta blockers', 'Calcium channel blockers (prescription only)']
},
{
id: 'diabetes',
name: 'Type 2 Diabetes',
symptoms: ['excessive thirst', 'frequent urination', 'fatigue', 'blurred vision', 'slow healing wounds'],
precautions: ['Monitor blood sugar', 'Regular exercise', 'Healthy diet', 'Weight management'],
medicines: ['Metformin', 'Insulin (if prescribed)', 'Blood sugar monitoring supplies']
},
{
id: 'asthma',
name: 'Asthma',
symptoms: ['wheezing', 'chest tightness', 'shortness of breath', 'coughing', 'difficulty breathing'],
precautions: ['Avoid triggers', 'Use air purifiers', 'Regular check-ups', 'Have action plan ready'],
medicines: ['Inhaled corticosteroids', 'Bronchodilators', 'Rescue inhalers']
},
{
id: 'gastritis',
name: 'Gastritis',
symptoms: ['stomach pain', 'nausea', 'bloating', 'indigestion', 'loss of appetite'],
precautions: ['Avoid spicy foods', 'Eat smaller meals', 'Limit alcohol', 'Stress management'],
medicines: ['Antacids', 'H2 blockers', 'Proton pump inhibitors']
},
{
id: 'anxiety',
name: 'Anxiety Disorder',
symptoms: ['excessive worry', 'restlessness', 'difficulty concentrating', 'sleep problems', 'rapid heartbeat'],
precautions: ['Regular exercise', 'Meditation', 'Adequate sleep', 'Stress management techniques'],
medicines: ['SSRIs (prescription)', 'Anti-anxiety medications', 'Therapy recommended']
},
{
id: 'arthritis',
name: 'Osteoarthritis',
symptoms: ['joint pain', 'stiffness', 'reduced flexibility', 'swelling', 'weakness'],
precautions: ['Regular exercise', 'Maintain healthy weight', 'Physical therapy', 'Joint protection'],
medicines: ['NSAIDs', 'Topical pain relievers', 'Joint supplements']
},
{
id: 'bronchitis',
name: 'Acute Bronchitis',
symptoms: ['persistent cough', 'chest congestion', 'fatigue', 'mild fever', 'wheezing'],
precautions: ['Rest', 'Humidifier use', 'Avoid smoking', 'Stay hydrated'],
medicines: ['Cough suppressants', 'Expectorants', 'Pain relievers for fever']
},
{
id: 'typhoid',
name: 'Typhoid Fever',
symptoms: ['high fever', 'weakness', 'stomach pain', 'headache', 'loss of appetite', 'rash', 'diarrhea or constipation'],
precautions: ['Proper hand hygiene', 'Safe drinking water', 'Fully cooked foods', 'Isolation during infection'],
medicines: ['Antibiotics (prescription only)', 'Fever reducers', 'Oral rehydration', 'Probiotics']
},
{
id: 'pneumonia',
name: 'Pneumonia',
symptoms: ['chest pain', 'difficulty breathing', 'cough with phlegm', 'fever and chills', 'fatigue', 'rapid breathing'],
precautions: ['Rest', 'Deep breathing exercises', 'Stay hydrated', 'Quit smoking', 'Follow vaccination schedule'],
medicines: ['Antibiotics (if bacterial)', 'Cough medicines', 'Pain relievers', 'Fever reducers']
},
{
id: 'acidity',
name: 'Acid Reflux (GERD)',
symptoms: ['heartburn', 'chest pain', 'difficulty swallowing', 'regurgitation', 'sour taste', 'chronic cough'],
precautions: ['Avoid trigger foods', 'Eat smaller meals', 'Don\'t lie down after eating', 'Maintain healthy weight'],
medicines: ['Antacids', 'H2 blockers', 'Proton pump inhibitors', 'Gas relievers']
},
{
id: 'malaria',
name: 'Malaria',
symptoms: ['high fever', 'chills', 'sweating', 'headache', 'muscle pain', 'fatigue', 'nausea', 'vomiting'],
precautions: ['Use mosquito nets', 'Insect repellent', 'Cover exposed skin', 'Remove standing water', 'Screen windows'],
medicines: ['Antimalarial medications (prescription)', 'Pain relievers', 'Fever reducers']
},
{
id: 'dengue',
name: 'Dengue Fever',
symptoms: ['high fever', 'severe headache', 'joint and muscle pain', 'rash', 'bleeding gums', 'fatigue', 'nausea'],
precautions: ['Prevent mosquito bites', 'Remove breeding sites', 'Use screens/nets', 'Stay hydrated', 'Rest'],
medicines: ['Pain relievers (avoid aspirin)', 'Fever reducers', 'Oral rehydration', 'Hospital care if severe']
}
];


// ---------- UI helpers ----------
const diseaseListEl = document.getElementById('diseaseList');
const quickChipsEl = document.getElementById('quickChips');
const messagesEl = document.getElementById('messages');
let userInput = document.getElementById('userInput');
let sendBtn = document.getElementById('sendBtn');
const clearBtn = document.getElementById('clearBtn');


function createDiseaseList(){
CONDITIONS.forEach(c => {
const d = document.createElement('div');
d.className = 'disease-item';
d.innerHTML = `<strong>${c.name}</strong><div class="small">${c.symptoms.slice(0,3).join(', ')}${c.symptoms.length>3?'...':''}</div>`;
d.onclick = ()=> showConditionInChat(c.id);
diseaseListEl.appendChild(d);
});


// quick chips — some common symptom combos
const chips = [
    'fever and cough',
    'sore throat',
    'stomach pain and nausea',
    'joint pain',
    'headache and dizziness',
    'chest pain',
    'breathing difficulty',
    'excessive thirst'
];
chips.forEach(text=>{
const chip = document.createElement('div');chip.className='chip';chip.textContent=text;chip.onclick=()=>{userInput.value=text;handleUserMessage(text)};quickChipsEl.appendChild(chip);
})
}


function appendMessage(text, who='bot', allowHtml=false){
    const m = document.createElement('div');
    m.className = 'msg '+(who==='bot'?'bot':'user');
    if(allowHtml){
        m.innerHTML = `<div>${text}</div>`;
    } else {
        m.innerHTML = `<div>${escapeHtml(text)}</div>`;
    }
    messagesEl.appendChild(m);
    messagesEl.scrollTop = messagesEl.scrollHeight;
}
function escapeHtml(unsafe){return unsafe.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');}


// ---------- Simple matching engine ----------
function showConditionInChat(id){
    const cond = CONDITIONS.find(c=>c.id===id);if(!cond) return;
    appendMessage(`<strong>${cond.name}</strong>`, 'bot', true);
    appendMessage(`<u>Typical symptoms:</u> ${cond.symptoms.join(', ')}`, 'bot', true);
    appendMessage(`<u>General precautions:</u> ${cond.precautions.join('; ')}`, 'bot', true);
    appendMessage(`<u>Example medicines / actions:</u> ${cond.medicines.join('; ')}`, 'bot', true);
}


function findBestMatchesFromText(text) {
    const t = text.toLowerCase();
    // Score by counting symptom keyword matches and disease name matches
    const results = CONDITIONS.map(c => {
        let score = 0;
        
        // Full disease name match
        if (t.includes(c.name.toLowerCase())) {
            score += 5;
        }
        // Partial disease name match
        else if (t.includes(c.name.toLowerCase().split(' ')[0])) {
            score += 3;
        }

        // Symptom matching with weighted scoring
        c.symptoms.forEach(s => {
            // Full symptom match
            if (t.includes(s.toLowerCase())) {
                score += 2;
            }
            // Partial symptom word match
            else {
                const symptomWords = s.toLowerCase().split(/\s+/);
                symptomWords.forEach(word => {
                    if (t.includes(word) && word.length > 3) { // Avoid matching small words
                        score += 1;
                    }
                });
            }
        });

        return { cond: c, score };
    }).filter(r => r.score > 0)
      .sort((a, b) => b.score - a.score);

    return results.map(r => r.cond);
}


function handleUserMessage(text){
    const t = text && text.trim(); if(!t) return;
    appendMessage(t,'user');


// quick guard: if user asks about emergency keywords
const emergencyWords = ['chest pain','difficulty breathing','shortness of breath','severe bleeding','unconscious','loss of consciousness'];
for(const w of emergencyWords) if(t.toLowerCase().includes(w)){
appendMessage("I detect a potential emergency. If this is an emergency, call your local emergency services right away or go to the nearest emergency department.");
return;
}
const matches = findBestMatchesFromText(t);
if(matches.length===0){
// fallback: ask clarifying Q and provide general advice
appendMessage("I couldn't confidently match a specific condition from that description. Here's what I can do:\n1) Ask for more symptoms (e.g., fever, cough, rash).\n2) Provide general self-care tips: rest, hydrate, monitor temperature, and seek medical care if symptoms worsen.");
return;
}


// present top match and offer alternatives
const top = matches[0];
appendMessage(`<strong>Possible condition:</strong> ${top.name}`, 'bot', true);
appendMessage(`<u>Symptoms that match:</u> ${top.symptoms.join(', ')}`, 'bot', true);
appendMessage(`<u>General precautions:</u> ${top.precautions.join('; ')}`, 'bot', true);
appendMessage(`<u>Example medicines / actions:</u> ${top.medicines.join('; ')}`, 'bot', true);
if(matches.length>1){
        const others = matches.slice(1).map(m=>m.name).join('; ');
        appendMessage(`<small>Other possible matches: ${others}. For a definitive diagnosis and prescriptions, please consult a healthcare professional.</small>`, 'bot', true);
    }
    appendMessage('<small>Reminder: this is educational only. For personalized prescriptions, see a licensed clinician.</small>', 'bot', true);
}


// ---------- Wire events ----------
sendBtn.onclick = ()=>{handleUserMessage(userInput.value);userInput.value='';userInput.focus();}
userInput.addEventListener('keydown', (e)=>{ if(e.key==='Enter'){sendBtn.click();}})
clearBtn.onclick = ()=>{messagesEl.innerHTML='';appendMessage('Hello! Describe symptoms or pick a condition on the left.');}


// ---------- Initialize ----------
createDiseaseList();
appendMessage('Hello! Describe symptoms or pick a condition on the left.');

function setupSearchAndSuggestions() {
    userInput.addEventListener('input', (e) => {
        const text = e.target.value.toLowerCase();
        if (text.length < 2) {
            clearSuggestions();
            return;
        }
        
        // Gather all unique symptoms and conditions
        const suggestions = new Set();
        CONDITIONS.forEach(condition => {
            if (condition.name.toLowerCase().includes(text)) {
                suggestions.add(condition.name);
            }
            condition.symptoms.forEach(symptom => {
                if (symptom.toLowerCase().includes(text)) {
                    suggestions.add(symptom);
                }
            });
        });

        updateSuggestions(Array.from(suggestions));
    });

    sendBtn.addEventListener('click', () => {
        handleUserMessage(userInput.value);
        userInput.value = '';
        clearSuggestions();
    });

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUserMessage(userInput.value);
            userInput.value = '';
            clearSuggestions();
        }
    });
}

function updateSuggestions(items) {
    const datalist = document.getElementById('symptom-suggestions');
    datalist.innerHTML = '';
    
    items.slice(0, 8).forEach(item => {
        const option = document.createElement('option');
        option.value = item;
        datalist.appendChild(option);
    });
}

function clearSuggestions() {
    const datalist = document.getElementById('symptom-suggestions');
    datalist.innerHTML = '';
}

document.addEventListener('DOMContentLoaded', () => {
    setupSearchAndSuggestions();
    appendMessage('Hello! Describe symptoms or pick a condition on the left.');
});

userInput.addEventListener('input', (e) => {
    const text = e.target.value.toLowerCase();
    if (text.length < 2) return;

    const allSymptoms = CONDITIONS.reduce((acc, condition) => {
        condition.symptoms.forEach(symptom => acc.add(symptom.toLowerCase()));
        return acc;
    }, new Set());

    const matchingSymptoms = Array.from(allSymptoms)
        .filter(symptom => symptom.includes(text))
        .slice(0, 5);

    updateSuggestions(matchingSymptoms);
});

// Add symptom weights for better matching
const SYMPTOM_WEIGHTS = {
    'fever': 3,
    'cough': 2,
    'headache': 2,
    'chest pain': 3,
    'difficulty breathing': 3,
    'nausea': 2,
    'vomiting': 2,
    'diarrhea': 2,
    'fatigue': 1,
    'rash': 2
};

function findMatchingConditions(symptoms) {
    const matches = CONDITIONS.map(condition => {
        let score = 0;
        let matchedSymptoms = [];

        // Convert input symptoms to array if string
        const symptomList = typeof symptoms === 'string' 
            ? symptoms.toLowerCase().split(/[,\s]+/) 
            : symptoms;

        symptomList.forEach(symptom => {
            condition.symptoms.forEach(condSymptom => {
                // Check for exact or partial matches
                if (condSymptom.toLowerCase().includes(symptom) || 
                    symptom.includes(condSymptom.toLowerCase())) {
                    const weight = SYMPTOM_WEIGHTS[symptom] || 1;
                    score += weight;
                    matchedSymptoms.push(condSymptom);
                }
            });
        });

        return {
            condition,
            score,
            matchedSymptoms: [...new Set(matchedSymptoms)]
        };
    });

    return matches
        .filter(m => m.score > 0)
        .sort((a, b) => b.score - a.score);
}

// Update handleUserMessage function
function handleUserMessage(text) {
    const t = text && text.trim();
    if(!t) return;
    
    appendMessage(t, 'user');
    
    // Extract symptoms from user input
    const symptoms = t.toLowerCase()
        .replace('i have', '')
        .replace('experiencing', '')
        .replace('suffering from', '')
        .split(/[,\s]+/)
        .filter(s => s.length > 2);

    // Find matching conditions
    const matches = CONDITIONS.filter(condition => {
        return condition.symptoms.some(symptom => 
            symptoms.some(s => symptom.toLowerCase().includes(s))
        ) || condition.name.toLowerCase().includes(t.toLowerCase());
    });

    if (matches.length === 0) {
        appendMessage("I couldn't find any conditions matching those symptoms. Please try describing your symptoms differently.", 'bot');
        return;
    }

    // Display results for each matching condition
    matches.slice(0, 3).forEach((condition, index) => {
        if (index === 0) {
            appendMessage(`<strong>Most likely condition: ${condition.name}</strong>`, 'bot', true);
        } else {
            appendMessage(`<strong>Other possible condition: ${condition.name}</strong>`, 'bot', true);
        }
        
        // Display matching symptoms
        const matchingSymptoms = condition.symptoms.filter(symptom =>
            symptoms.some(s => symptom.toLowerCase().includes(s))
        );
        
        if (matchingSymptoms.length > 0) {
            appendMessage(`<u>Matching symptoms:</u> ${matchingSymptoms.join(', ')}`, 'bot', true);
        }
        
        // Display all symptoms
        appendMessage(`<u>All typical symptoms:</u> ${condition.symptoms.join(', ')}`, 'bot', true);
        
        // Display precautions and medicines
        appendMessage(`<u>Recommended precautions:</u> ${condition.precautions.join('; ')}`, 'bot', true);
        appendMessage(`<u>Possible treatments:</u> ${condition.medicines.join('; ')}`, 'bot', true);
        appendMessage('---', 'bot', true);
    });

    appendMessage('<small>Note: This is for educational purposes only. Please consult a healthcare professional for proper diagnosis and treatment.</small>', 'bot', true);
}

// Update the search suggestions
function updateSuggestions(text) {
    const suggestions = new Set();
    
    CONDITIONS.forEach(condition => {
        // Add condition names
        if (condition.name.toLowerCase().includes(text.toLowerCase())) {
            suggestions.add(condition.name);
        }
        
        // Add symptoms
        condition.symptoms.forEach(symptom => {
            if (symptom.toLowerCase().includes(text.toLowerCase())) {
                suggestions.add(symptom);
            }
        });
    });

    const datalist = document.getElementById('symptom-suggestions');
    datalist.innerHTML = Array.from(suggestions)
        .slice(0, 8)
        .map(item => `<option value="${item}">`)
        .join('');
}

// Update input event listener
userInput.addEventListener('input', (e) => {
    const text = e.target.value;
    if (text.length < 2) return;
    updateSuggestions(text);
});

// Add click handler for suggestions
userInput.addEventListener('change', (e) => {
    const selected = e.target.value;
    if (selected) {
        handleUserMessage(selected);
        userInput.value = '';
    }
});