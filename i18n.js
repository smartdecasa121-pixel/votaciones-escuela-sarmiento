/* Sistema de idiomas manual — Votaciones Escuela Sarmiento.
   Español es el idioma base. Los textos no traducidos conservan el original.
   Para sumar idiomas, agregar su código a LANGUAGES y sus traducciones a PACKS. */
(function(){
'use strict';
const LANGUAGES=[
 {code:'es',name:'Español'},{code:'en',name:'English'},{code:'pt-BR',name:'Português (Brasil)'},
 {code:'fr',name:'Français'},{code:'de',name:'Deutsch'},{code:'it',name:'Italiano'},
 {code:'ru',name:'Русский'},{code:'zh-CN',name:'简体中文'},{code:'ja',name:'日本語'},
 {code:'ko',name:'한국어'},{code:'ar',name:'العربية'},{code:'hi',name:'हिन्दी'}
];
const BASE={
 'Inicio':['Home','Início','Accueil','Startseite','Home','Главная','首页','ホーム','홈','الرئيسية','होम'],
 'Grupos':['Groups','Grupos','Groupes','Gruppen','Gruppi','Группы','群组','グループ','그룹','المجموعات','समूह'],
 'Administración':['Administration','Administração','Administration','Verwaltung','Amministrazione','Администрирование','管理','管理','관리','الإدارة','प्रशासन'],
 'Configuración':['Settings','Configurações','Paramètres','Einstellungen','Impostazioni','Настройки','设置','設定','설정','الإعدادات','सेटिंग्स'],
 'Notificaciones':['Notifications','Notificações','Notifications','Benachrichtigungen','Notifiche','Уведомления','通知','通知','알림','الإشعارات','सूचनाएँ'],
 'Ingresar':['Log in','Entrar','Se connecter','Anmelden','Accedi','Войти','登录','ログイン','로그인','تسجيل الدخول','लॉग इन करें'],
 'Salir':['Log out','Sair','Se déconnecter','Abmelden','Esci','Выйти','退出','ログアウト','로그아웃','تسجيل الخروج','लॉग आउट करें'],
 'Invitado':['Guest','Visitante','Invité','Gast','Ospite','Гость','访客','ゲスト','게스트','زائر','अतिथि'],
 'Guardar idioma':['Save language','Salvar idioma','Enregistrer la langue','Sprache speichern','Salva lingua','Сохранить язык','保存语言','言語を保存','언어 저장','حفظ اللغة','भाषा सहेजें'],
 'Idioma':['Language','Idioma','Langue','Sprache','Lingua','Язык','语言','言語','언어','اللغة','भाषा'],
 'Idioma de la cuenta':['Account language','Idioma da conta','Langue du compte','Kontosprache','Lingua dell’account','Язык аккаунта','账户语言','アカウントの言語','계정 언어','لغة الحساب','खाते की भाषा'],
 'Mi perfil':['My profile','Meu perfil','Mon profil','Mein Profil','Il mio profilo','Мой профиль','我的资料','プロフィール','내 프로필','ملفي الشخصي','मेरी प्रोफ़ाइल'],
 'Seguridad':['Security','Segurança','Sécurité','Sicherheit','Sicurezza','Безопасность','安全','セキュリティ','보안','الأمان','सुरक्षा'],
 'Guardar nombre':['Save name','Salvar nome','Enregistrer le nom','Namen speichern','Salva nome','Сохранить имя','保存姓名','名前を保存','이름 저장','حفظ الاسم','नाम सहेजें'],
 'Nombre para mostrar':['Display name','Nome de exibição','Nom affiché','Anzeigename','Nome visualizzato','Отображаемое имя','显示名称','表示名','표시 이름','الاسم المعروض','प्रदर्शित नाम'],
 'Nueva contraseña':['New password','Nova senha','Nouveau mot de passe','Neues Passwort','Nuova password','Новый пароль','新密码','新しいパスワード','새 비밀번호','كلمة مرور جديدة','नया पासवर्ड'],
 'Cambiar contraseña':['Change password','Alterar senha','Changer le mot de passe','Passwort ändern','Cambia password','Изменить пароль','修改密码','パスワードを変更','비밀번호 변경','تغيير كلمة المرور','पासवर्ड बदलें'],
 'Administrar notificaciones 🔔':['Manage notifications 🔔','Gerenciar notificações 🔔','Gérer les notifications 🔔','Benachrichtigungen verwalten 🔔','Gestisci notifiche 🔔','Управлять уведомлениями 🔔','管理通知 🔔','通知を管理 🔔','알림 관리 🔔','إدارة الإشعارات 🔔','सूचनाएँ प्रबंधित करें 🔔'],
 'Cerrar sesión':['Log out','Sair da conta','Se déconnecter','Abmelden','Esci','Выйти из аккаунта','退出登录','ログアウト','로그아웃','تسجيل الخروج','लॉग आउट करें'],
 'Tipo de cuenta:':['Account type:','Tipo de conta:','Type de compte :','Kontotyp:','Tipo di account:','Тип аккаунта:','账户类型：','アカウントの種類：','계정 유형:','نوع الحساب:','खाते का प्रकार:'],
 'Estudiante':['Student','Estudante','Élève','Schüler/in','Studente','Ученик','学生','生徒','학생','طالب','छात्र'],
 'Participá · Proponé · Votá':['Participate · Suggest · Vote','Participe · Sugira · Vote','Participez · Proposez · Votez','Mitmachen · Vorschlagen · Abstimmen','Partecipa · Proponi · Vota','Участвуй · Предлагай · Голосуй','参与 · 提议 · 投票','参加 · 提案 · 投票','참여 · 제안 · 투표','شارك · اقترح · صوّت','भाग लें · सुझाव दें · वोट करें'],
 'Tu escuela,':['Your school,','Sua escola,','Ton école,','Deine Schule,','La tua scuola,','Твоя школа,','你的学校，','あなたの学校、','우리 학교,','مدرستك،','आपका स्कूल,'],
 'tu voz.':['your voice.','sua voz.','ta voix.','deine Stimme.','la tua voce.','твой голос.','你的声音。','あなたの声。','여러분의 목소리.','صوتك.','आपकी आवाज़।'],
 'Entrar a mis grupos →':['Open my groups →','Acessar meus grupos →','Accéder à mes groupes →','Meine Gruppen öffnen →','Apri i miei gruppi →','Открыть мои группы →','进入我的群组 →','自分のグループへ →','내 그룹 열기 →','افتح مجموعاتي ←','मेरे समूह खोलें →'],
 'Un acuerdo para convivir mejor':['An agreement to live together better','Um acordo para convivermos melhor','Un accord pour mieux vivre ensemble','Eine Vereinbarung für ein besseres Miteinander','Un accordo per convivere meglio','Договорённость для лучшей совместной жизни','让我们更好相处的约定','より良く共に過ごすための約束','더 나은 공동체를 위한 약속','اتفاق لنتعايش بشكل أفضل','बेहतर साथ रहने का समझौता'],
 'Mis grupos':['My groups','Meus grupos','Mes groupes','Meine Gruppen','I miei gruppi','Мои группы','我的群组','自分のグループ','내 그룹','مجموعاتي','मेरे समूह'],
 'Crear grupo':['Create group','Criar grupo','Créer un groupe','Gruppe erstellen','Crea gruppo','Создать группу','创建群组','グループを作成','그룹 만들기','إنشاء مجموعة','समूह बनाएँ'],
 'Buscar grupos':['Search groups','Buscar grupos','Rechercher des groupes','Gruppen suchen','Cerca gruppi','Поиск групп','搜索群组','グループを検索','그룹 검색','البحث عن مجموعات','समूह खोजें'],
 'Grupos públicos':['Public groups','Grupos públicos','Groupes publics','Öffentliche Gruppen','Gruppi pubblici','Публичные группы','公开群组','公開グループ','공개 그룹','مجموعات عامة','सार्वजनिक समूह'],
 'Grupos privados':['Private groups','Grupos privados','Groupes privés','Private Gruppen','Gruppi privati','Частные группы','私人群组','非公開グループ','비공개 그룹','مجموعات خاصة','निजी समूह'],
 'Descubrir':['Discover','Descobrir','Découvrir','Entdecken','Scopri','Обзор','发现','見つける','둘러보기','اكتشف','खोजें'],
 'Candidatos':['Candidates','Candidatos','Candidats','Kandidaten','Candidati','Кандидаты','候选人','候補者','후보자','المرشحون','उम्मीदवार'],
 'Votaciones':['Voting','Votações','Votes','Abstimmungen','Votazioni','Голосования','投票','投票','투표','التصويت','मतदान'],
 'Chat':['Chat','Chat','Discussion','Chat','Chat','Чат','聊天','チャット','채팅','الدردشة','चैट'],
 'Volver':['Back','Voltar','Retour','Zurück','Indietro','Назад','返回','戻る','뒤로','رجوع','वापस'],
 'Votar por este proyecto':['Vote for this project','Votar neste projeto','Voter pour ce projet','Für dieses Projekt stimmen','Vota per questo progetto','Голосовать за этот проект','为此项目投票','このプロジェクトに投票','이 프로젝트에 투표','صوّت لهذا المشروع','इस परियोजना के लिए वोट करें'],
 'Voto emitido':['Vote submitted','Voto enviado','Vote enregistré','Stimme abgegeben','Voto inviato','Голос учтён','已投票','投票済み','투표 완료','تم التصويت','मतदान हो गया'],
 'Tu voz cuenta':['Your voice matters','Sua voz importa','Votre voix compte','Deine Stimme zählt','La tua voce conta','Твой голос важен','你的声音很重要','あなたの声が大切です','여러분의 목소리가 중요합니다','صوتك مهم','आपकी आवाज़ मायने रखती है'],
 'Enviar propuesta':['Submit proposal','Enviar proposta','Envoyer la proposition','Vorschlag senden','Invia proposta','Отправить предложение','提交提议','提案を送信','제안 제출','إرسال الاقتراح','प्रस्ताव भेजें'],
 'Aprobar':['Approve','Aprovar','Approuver','Genehmigen','Approva','Одобрить','批准','承認','승인','موافقة','स्वीकृत करें'],
 'Rechazar':['Reject','Rejeitar','Refuser','Ablehnen','Rifiuta','Отклонить','拒绝','却下','거부','رفض','अस्वीकार करें'],
 'Usuarios':['Users','Usuários','Utilisateurs','Benutzer','Utenti','Пользователи','用户','ユーザー','사용자','المستخدمون','उपयोगकर्ता'],
 'Propuestas y candidatos':['Proposals and candidates','Propostas e candidatos','Propositions et candidats','Vorschläge und Kandidaten','Proposte e candidati','Предложения и кандидаты','提议和候选人','提案と候補者','제안 및 후보자','الاقتراحات والمرشحون','प्रस्ताव और उम्मीदवार'],
 'Resultados por propuesta':['Results by proposal','Resultados por proposta','Résultats par proposition','Ergebnisse nach Vorschlag','Risultati per proposta','Результаты по предложениям','各提议的结果','提案別の結果','제안별 결과','النتائج حسب الاقتراح','प्रस्ताव के अनुसार परिणाम'],
 'Actualizar panel':['Refresh dashboard','Atualizar painel','Actualiser le tableau de bord','Dashboard aktualisieren','Aggiorna pannello','Обновить панель','刷新面板','パネルを更新','대시보드 새로고침','تحديث لوحة التحكم','डैशबोर्ड रीफ़्रेश करें'],
 'No hay grupos públicos por ahora.':['No public groups yet.','Ainda não há grupos públicos.','Aucun groupe public pour le moment.','Noch keine öffentlichen Gruppen.','Non ci sono ancora gruppi pubblici.','Пока нет публичных групп.','暂时没有公开群组。','公開グループはまだありません。','아직 공개 그룹이 없습니다.','لا توجد مجموعات عامة حاليًا.','अभी कोई सार्वजनिक समूह नहीं है।'],
 'Todavía no te uniste a ningún grupo.':['You have not joined any groups yet.','Você ainda não entrou em nenhum grupo.','Vous n’avez encore rejoint aucun groupe.','Du bist noch keiner Gruppe beigetreten.','Non hai ancora aderito a nessun gruppo.','Вы ещё не вступили ни в одну группу.','你还没有加入任何群组。','まだグループに参加していません。','아직 가입한 그룹이 없습니다.','لم تنضم إلى أي مجموعة بعد.','आप अभी तक किसी समूह में शामिल नहीं हुए हैं।'],
 'No hay proyectos aprobados para votar todavía.':['There are no approved projects to vote on yet.','Ainda não há projetos aprovados para votação.','Aucun projet approuvé à voter pour le moment.','Es gibt noch keine genehmigten Projekte zur Abstimmung.','Non ci sono ancora progetti approvati da votare.','Пока нет одобренных проектов для голосования.','目前还没有获批的投票项目。','投票できる承認済みプロジェクトはまだありません。','아직 투표할 승인된 프로젝트가 없습니다.','لا توجد مشاريع معتمدة للتصويت عليها بعد.','अभी तक मतदान के लिए स्वीकृत परियोजनाएँ नहीं हैं।']
};
const CODES=LANGUAGES.map(x=>x.code);
const PACKS={es:{},};
CODES.slice(1).forEach((code,index)=>{PACKS[code]={};Object.entries(BASE).forEach(([source,values])=>{PACKS[code][source]=values[index]})});
const STORAGE_KEY='vse-language';
let current='es';
const originals=new WeakMap();
let busy=false;
const dictionary=()=>PACKS[current]||{};
function translateText(source){
 let out=source;const entries=Object.entries(dictionary()).sort((a,b)=>b[0].length-a[0].length);
 for(const [from,to] of entries)if(from&&out.includes(from))out=out.split(from).join(to);
 return out;
}
function rememberAndTranslate(node){
 if(!node||node.nodeType!==Node.TEXT_NODE)return;
 if(!originals.has(node))originals.set(node,node.nodeValue);
 const source=originals.get(node);const next=current==='es'?source:translateText(source);
 if(node.nodeValue!==next){busy=true;node.nodeValue=next;busy=false}
}
function translateTree(root){
 if(root.nodeType===Node.TEXT_NODE){rememberAndTranslate(root);return}
 if(root.nodeType!==Node.ELEMENT_NODE&&root!==document)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let node;while((node=walker.nextNode()))rememberAndTranslate(node);
 if(root.querySelectorAll)root.querySelectorAll('input,textarea,button,[title],[aria-label]').forEach(el=>{
  ['placeholder','title','aria-label'].forEach(attr=>{
   if(el.hasAttribute(attr)){
    const key='data-i18n-original-'+attr;
    if(!el.hasAttribute(key))el.setAttribute(key,el.getAttribute(attr));
    const source=el.getAttribute(key);const value=current==='es'?source:translateText(source);
    if(el.getAttribute(attr)!==value)el.setAttribute(attr,value);
   }
  });
 });
}
function restoreAndTranslateAll(){
 busy=true;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){if(!originals.has(node))originals.set(node,node.nodeValue);const source=originals.get(node);node.nodeValue=current==='es'?source:translateText(source)}
 document.title=current==='es'?'Votaciones Escuela Sarmiento':translateText('Votaciones Escuela Sarmiento');
 busy=false;
}
function setLanguage(code,persist=true){
 current=CODES.includes(code)?code:'es';
 if(persist){try{localStorage.setItem(STORAGE_KEY,current)}catch(e){}}
 restoreAndTranslateAll();
 document.documentElement.lang=current;document.documentElement.dir=current==='ar'?'rtl':'ltr';
}
function populateLanguageSelect(select){
 if(!select||select.dataset.i18nReady==='true')return;
 const preferred=(()=>{try{return localStorage.getItem(STORAGE_KEY)}catch(e){return null}})()||current;
 select.innerHTML=LANGUAGES.map(l=>'<option value="'+l.code+'">'+l.name+'</option>').join('');
 select.value=CODES.includes(preferred)?preferred:'es';
 select.dataset.i18nReady='true';
}
function saveLanguage(){
 const select=document.getElementById('settingsLanguage');const value=select?.value||'es';
 setLanguage(value);
 const btn=document.getElementById('saveLanguage');if(btn){btn.textContent=translateText('Guardar idioma');}
 const account=window.vseSupabaseClient;
 if(window.db&&typeof window.db.rpc==='function'){
  window.db.rpc('update_account_language',{p_language:value}).then(async({error})=>{
   if(error&&window.db.from){
    const fallback=await window.db.from('profiles').update({language:value}).eq('user_id',(await window.db.auth.getUser()).data.user?.id);
    if(fallback.error){if(window.toast)window.toast(current==='es'?'Idioma guardado en este dispositivo; no se pudo sincronizar con la cuenta.':'Language saved on this device; account sync failed.');return}
   }
   if(window.profile)window.profile.language=value;
   if(window.toast)window.toast(translateText('Idioma')+': '+LANGUAGES.find(l=>l.code===value).name);
  }).catch(()=>{if(window.toast)window.toast('Idioma guardado en este dispositivo.')});
 }else if(window.toast){window.toast(translateText('Idioma')+': '+LANGUAGES.find(l=>l.code===value).name)}
}
document.addEventListener('click',function(event){
 const button=event.target.closest('#saveLanguage');if(!button)return;
 event.preventDefault();event.stopImmediatePropagation();saveLanguage();
},true);
const observer=new MutationObserver(records=>{
 if(busy)return;
 for(const record of records){
  if(record.type==='childList')record.addedNodes.forEach(node=>translateTree(node));
  else if(record.type==='characterData')rememberAndTranslate(record.target);
 }
});
function init(){
 const stored=(()=>{try{return localStorage.getItem(STORAGE_KEY)}catch(e){return null}})();
 const profileLanguage=window.profile?.language;
 setLanguage(stored||profileLanguage||'es',Boolean(stored));
 window.addEventListener('vse-profile-loaded',event=>{let hasLocal=false;try{hasLocal=Boolean(localStorage.getItem(STORAGE_KEY))}catch(e){}if(!hasLocal&&event.detail?.language)setLanguage(event.detail.language,true)});
 translateTree(document.body);
 observer.observe(document.body,{childList:true,subtree:true,characterData:true});
 const settingsObserver=new MutationObserver(()=>{const select=document.getElementById('settingsLanguage');if(select)populateLanguageSelect(select)});
 settingsObserver.observe(document.body,{childList:true,subtree:true});
 document.addEventListener('change',e=>{if(e.target?.id==='settingsLanguage'){}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.VSELanguage={languages:LANGUAGES,set:setLanguage,get:()=>current,translate:translateText};
})();