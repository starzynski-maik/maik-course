// script.js - basic interactivity: language toggle, lesson modal, quiz
(function(){
  const langToggle = document.getElementById('langToggle');
  let lang = 'pl'; // default
  function applyLang(){
    document.querySelectorAll('[data-pl]').forEach(el=>{
      el.textContent = el.getAttribute('data-' + lang) || el.textContent;
    });
    langToggle.textContent = lang === 'pl' ? 'EN' : 'PL';
  }
  langToggle.addEventListener('click', ()=>{
    lang = lang === 'pl' ? 'en' : 'pl';
    applyLang();
  });
  applyLang();

  window.openTrack = function(track){
    // simple navigation effect: scroll to section and highlight
    const card = document.getElementById('card-' + track);
    if(card){
      card.scrollIntoView({behavior:'smooth',block:'center'});
      card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.12)';
      setTimeout(()=>card.style.boxShadow='0 6px 18px rgba(20,30,40,0.04)',1600);
    }
  };

  window.openLesson = function(track, lessonId){
    const modal = document.getElementById('lessonModal');
    modal.setAttribute('aria-hidden','false');
    document.getElementById('lessonTitle').textContent = (track.toUpperCase() + ' — Demo lekcja');
    document.getElementById('lessonText').textContent = 'To jest przykładowa demo lekcja dla ścieżki ' + track.toUpperCase() + '. W prawdziwym systemie tutaj będzie wideo, transkrypcja oraz materiały do pobrania.';
  };
  window.closeLesson = function(){ document.getElementById('lessonModal').setAttribute('aria-hidden','true'); };

  window.startQuiz = function(){ document.getElementById('q1').scrollIntoView({behavior:'smooth'}); closeLesson(); };

  window.submitQuiz = function(){
    const opts = document.getElementsByName('q1');
    let val = null;
    for(const o of opts) if(o.checked) val = o.value;
    const res = document.getElementById('quizResult');
    if(!val){ res.textContent = 'Wybierz odpowiedź.'; return; }
    if(val === 'a'){
      res.textContent = 'Dobra odpowiedź! Łata jest elementem konstrukcji dachu.';
    } else {
      res.textContent = 'Niepoprawnie. Prawidłowa odpowiedź to: Łata.';
    }
  };
})();