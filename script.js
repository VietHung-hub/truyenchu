
let chapters = [];

async function loadData() {
    const res = await fetch('chapters.json');
    chapters = await res.json();
    
    if (window.location.pathname.includes('reader.html')) {
        initReader();
    } else {
        initIndex();
    }
}

function initIndex() {
    const list = document.getElementById('chapter-list');
    chapters.forEach((ch, index) => {
        const a = document.createElement('a');
        a.href = `reader.html?chap=${index}`;
        a.className = 'chapter-item';
        a.innerText = ch.title;
        list.appendChild(a);
    });

    // History
    const lastIdx = localStorage.getItem('last_chapter_index');
    if (lastIdx !== null) {
        document.getElementById('history-section').classList.remove('hidden');
        document.getElementById('last-chap-num').innerText = parseInt(lastIdx) + 1;
        document.getElementById('resume-btn').onclick = () => {
            window.location.href = `reader.html?chap=${lastIdx}`;
        };
    }
}

function initReader() {
    const params = new URLSearchParams(window.location.search);
    let currentIdx = parseInt(params.get('chap')) || 0;

    function renderChapter(idx) {
        if (idx < 0 || idx >= chapters.length) return;
        
        const ch = chapters[idx];
        document.getElementById('chapter-title').innerText = ch.title;
        document.getElementById('nav-title').innerText = ch.title;
        document.getElementById('text-body').innerText = ch.content;
        
        // Buttons
        document.getElementById('prev-btn').disabled = (idx === 0);
        document.getElementById('next-btn').disabled = (idx === chapters.length - 1);
        
        // Save history
        localStorage.setItem('last_chapter_index', idx);
        
        // Scroll to top
        window.scrollTo(0, 0);
        
        // Update URL without reloading
        const newUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + `?chap=${idx}`;
        window.history.pushState({path:newUrl},'',newUrl);
        currentIdx = idx;
    }

    document.getElementById('prev-btn').onclick = () => renderChapter(currentIdx - 1);
    document.getElementById('next-btn').onclick = () => renderChapter(currentIdx + 1);

    renderChapter(currentIdx);
}

loadData();
