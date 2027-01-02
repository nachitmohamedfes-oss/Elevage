/* Choix Français / العربية. Les données restent enregistrées en français. */
(function(){
const ar = localStorage.getItem("langue") === "ar";

/* bouton de langue dans l'en-tête */
const reg = document.getElementById("t-reg");
const b = document.createElement("button");
b.type = "button";
b.textContent = ar ? "Français" : "العربية";
b.style.cssText = "width:auto;min-height:32px;margin:0 6px;padding:2px 10px;font-size:14px;background:#c9a227;color:#1e2a24";
b.onclick = () => { localStorage.setItem("langue", ar ? "fr" : "ar"); location.reload(); };
reg.before(b);
if(!ar) return;

/* une ligne = français=arabe ; ajoutez vos mots ici */
const T = `Accueil=الرئيسية
Animaux=الحيوانات
Repro.=التناسل
Croiss.=النمو
Santé=الصحة
Finances=المالية
Rations=العلائق
Élevage=تربية الماشية
Coopérative Africaine=التعاونية الإفريقية
de Service Agricole=للخدمات الفلاحية
Votre partenaire en élevage=شريككم في تربية الماشية
Bienvenue=مرحبا
Nachit Mohamed, conseiller en élevage=ناشط محمد، مستشار في تربية الماشية
Mon compte=حسابي
E-mail=البريد الإلكتروني
Mot de passe (6 caractères minimum)=كلمة السر (6 أحرف على الأقل)
Créer un compte=إنشاء حساب
Se connecter=تسجيل الدخول
Se déconnecter=تسجيل الخروج
Mot de passe oublié ?=نسيت كلمة السر؟
Connecté=متصل
Brebis=نعجة
Béliers=الفحول
Bélier=فحل
Agnelles=الخروفات
Agnelle=خروفة
Agneaux=الخرفان
Agneau=خروف
Lots=المجموعات
Effectif=العدد
GMQ moyen=متوسط الزيادة اليومية
Ventes=المبيعات
Vente=بيع
Dépenses=المصاريف
Dépense=مصروف
Résultat=النتيجة
Prochains agnelages=الولادات المقبلة
Rappels de santé urgents=تذكيرات صحية مستعجلة
Aucun agnelage prévu.=لا توجد ولادات مبرمجة.
Aucun rappel urgent.=لا توجد تذكيرات مستعجلة.
À faire=ما يجب القيام به
Rien d'urgent pour le moment.=لا شيء مستعجل حاليا.
Envoyer le point au conseiller=إرسال الوضعية إلى المستشار
Documents PDF=وثائق PDF
Pesées et GMQ=الأوزان والزيادة اليومية
Feuille de pesée=ورقة الوزن
Ajouter un animal=إضافة حيوان
Numéro de boucle=رقم الحلقة
N° de boucle=رقم الحلقة
Photo=الصورة
Race=السلالة
Catégorie=الصنف
Âge=العمر
Poids vif (kg)=الوزن الحي (كغ)
État physiologique=الحالة الفيزيولوجية
Vide=فارغة
Saillie=ملقحة
Gestante=حامل
Allaitante=مرضعة
Tarie=جافة
Croisé=مهجن
Autre=آخر
Simple=فردي
Double=توأم
Triple=ثلاثة توائم
Type de naissance=نوع الولادة
Vérification=مراجعة
Suivant=التالي
Retour=رجوع
Ignorer=تخطي
Prendre une photo=التقاط صورة
Joindre un fichier=إرفاق ملف
Enregistrer et animal suivant=حفظ والمرور للحيوان التالي
Rechercher un animal=البحث عن حيوان
Photographier la boucle=تصوير الحلقة
ou tapez le numéro=أو اكتب الرقم
Aucun animal trouvé.=لم يتم العثور على أي حيوان.
Aucun animal.=لا يوجد أي حيوان.
Modifier=تعديل
Suppr.=حذف
Enregistrer=حفظ
Annuler=إلغاء
Fermer=إغلاق
Effacer=مسح
Date de naissance=تاريخ الازدياد
choisir=اختر
Faites défiler=مرر للاختيار
Dents de lait=أسنان اللبن
2 dents=سنّان
4 dents=4 أسنان
6 dents=6 أسنان
8 dents=8 أسنان
Bouche usée=أسنان متآكلة
Enregistrer une lutte=تسجيل تلقيح
Date de lutte=تاريخ التلقيح
Enregistrer la lutte=حفظ التلقيح
Lutte de lot=تلقيح مجموعة
Nom du lot (facultatif)=اسم المجموعة (اختياري)
Date de mise à la reproduction=تاريخ الإدخال للتناسل
Tout cocher=تحديد الكل
Tout décocher=إلغاء تحديد الكل
Enregistrer le lot=حفظ المجموعة
Statut=الوضعية
En attente=في الانتظار
Agnelée=ولدت
Date d'agnelage=تاريخ الولادة
Nombre d'agneaux nés=عدد المواليد
Enregistrer une pesée=تسجيل وزن
Animal=الحيوان
Date de pesée=تاريخ الوزن
Poids (kg)=الوزن (كغ)
Enregistrer la pesée=حفظ الوزن
Pesée par lot=وزن جماعي
Groupe=المجموعة
Tous=الكل
Enregistrer les pesées=حفظ الأوزان
Enregistrer un soin=تسجيل علاج
Type de soin=نوع العلاج
Vaccin=تلقيح صحي
Vermifuge=دواء الديدان
Traitement=علاج
Produit (nom)=اسم الدواء
Date du soin=تاريخ العلاج
Rappel dans (jours, facultatif)=تذكير بعد (أيام، اختياري)
Enregistrer le soin=حفظ العلاج
Soins par lot=علاج جماعي
Rappel fait=تم التذكير
Enregistrer une vente ou une dépense=تسجيل بيع أو مصروف
Type=النوع
Date=التاريخ
Montant (DH)=المبلغ (درهم)
Note (facultatif)=ملاحظة (اختياري)
Aliment=العلف
Soins vétérinaires=العلاج البيطري
Réglages=الإعدادات
Nom de l'élevage=اسم الضيعة
Ville=المدينة
Sauvegarde=النسخ الاحتياطي
Sauvegarder=حفظ نسخة
Restaurer=استرجاع
Synchronisation en ligne=المزامنة عبر الإنترنت
Mes rations=علائقي
Ouvrir=فتح
Partager=مشاركة
janv=يناير
févr=فبراير
mars=مارس
avr=أبريل
mai=ماي
juin=يونيو
juil=يوليوز
août=غشت
sept=شتنبر
oct=أكتوبر
nov=نونبر
déc=دجنبر
Compte en attente d’activation. Contactez votre conseiller.=الحساب في انتظار التفعيل. اتصل بالمستشار.
Abonnement terminé : lecture seule. Contactez votre conseiller.=انتهى الاشتراك: قراءة فقط. اتصل بالمستشار.
Créez votre compte ou connectez-vous : ⚙ → Synchronisation en ligne.=أنشئ حسابك أو سجل الدخول.`;
const D = new Map(T.split("\n").map(l => { const i = l.indexOf("="); return [l.slice(0,i), l.slice(i+1)]; }));

function mot(s){
  if(D.has(s)) return D.get(s);
  let m;
  if(m = s.match(/^dans (\d+) j(ours)?$/)) return "بعد " + m[1] + " يوم";
  if(m = s.match(/^en retard de (\d+) j(ours)?$/)) return "متأخر بـ " + m[1] + " يوم";
  if(m = s.match(/^(Brebis|Béliers?|Agnelles?|Agneaux|Agneau|Effectif) (\d+)$/)) return D.get(m[1]) + " " + m[2];
  return s;
}
function tr(s){
  const m = s.match(/^([\s\p{Extended_Pictographic}\uFE0F←⚙⬜✕]*)([\s\S]*?)(\s*)$/u);
  const c = m[2];
  const r = D.has(c) ? D.get(c) : c.split(/( · | — | : )/).map(mot).join("");
  return m[1] + r + m[3];
}
function passer(n){
  if(n.nodeType === 3){
    const p = n.parentElement;
    if(!p || p.closest("script,style,textarea,#doc")) return;
    /* garder la valeur française des listes */
    if(p.tagName === "OPTION" && !p.hasAttribute("value")) p.setAttribute("value", p.textContent);
    const t = tr(n.data); if(t !== n.data) n.data = t;
    return;
  }
  if(n.nodeType !== 1 || n.matches("script,style,#doc")) return;
  if(n.placeholder){ const t = tr(n.placeholder); if(t !== n.placeholder) n.placeholder = t; }
  n.childNodes.forEach(passer);
}

document.documentElement.lang = "ar";
document.documentElement.dir = "rtl";
const css = document.createElement("style");
css.textContent = "#t-sync{margin-left:0;margin-right:auto}#t-reg{margin-left:0!important}";
document.head.appendChild(css);

passer(document.body);
new MutationObserver(l => l.forEach(x => x.type === "characterData" ? passer(x.target) : x.addedNodes.forEach(passer)))
  .observe(document.body, { childList:true, subtree:true, characterData:true });

const al = window.alert.bind(window), co = window.confirm.bind(window);
window.alert = s => al(tr(String(s)));
window.confirm = s => co(tr(String(s)));
})();
