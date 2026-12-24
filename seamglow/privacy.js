// Seamglow privacy text, one source for the in-app page (Settings) and the public web page (privacy.html).
// DRAFT: to be checked by a data protection lawyer before the store release.
// Each language: t = title, s = [heading, text] pairs, m = label of Google's page, c = label before the contact address,
// h = the "Help & contact" page: title, question, ad report heading and text.
// Keep every statement true for the shipped app (see GIZLILIK-UYUM.md): change the app, change this text.
(function () {
  const CONTACT = 'KSK Gameworks, contact.kskstudio@gmail.com';   // publisher name and public contact address
  const MAIL = 'contact.kskstudio@gmail.com';
  const DATE = '2026-12-24';
  const GOOGLE = 'https://policies.google.com/technologies/partner-sites';
  const T = {
    en: { t: 'Privacy', m: 'How Google uses data from apps', c: 'Contact',
      h: ['Help & contact', 'A question, a problem or an idea? Write to us:', 'Report an ad', 'Did you see an ad that is inappropriate or not right for your age? Take a screenshot and write to us; we can block it. You can also tap the small ⓘ mark on the ad to report it to Google.'], s: [
      ['In short', 'Seamglow has no accounts and no server of its own. We do not collect or receive your personal data.'],
      ['On your device', 'Your saved game, records and settings stay on your device. If device backup is on, they may be part of your own backup.'],
      ['Ads', 'Ads come from Google AdMob. To show them, Google receives your IP address (which can show your approximate location), device and app information, ad interactions and diagnostics. Ads are not personalised, and the app does not use your advertising ID.'],
      ['Other countries', 'Google may process this data on servers outside your country.'],
      ['Your choices', 'Where the law requires it, you are asked for your choice before ads are loaded, and you can change it later in Settings. Uninstalling the app deletes what is stored on the device. Depending on where you live, you may have the right to access or delete your data, or to object.'],
      ['Protection and storage', 'We keep no copy of this data. Google must protect it under its agreement with us and its own privacy policy, and decides how long it is kept (see the link below). To ask about your data or withdraw your choice, use Settings or write to us.'],
      ['Children', 'Seamglow is not directed at children under 13.']] },
    tr: { t: 'Gizlilik', m: 'Google uygulamalardan gelen verileri nasıl kullanır', c: 'İletişim',
      h: ['Yardım ve iletişim', 'Sorun, önerin ya da takıldığın bir yer mi var? Bize yaz:', 'Reklam bildir', 'Uygunsuz ya da yaşına uygun olmayan bir reklam mı gördün? Ekran görüntüsü alıp bize yaz, o reklamı engelleyebiliriz. Reklamın üstündeki küçük ⓘ işaretine dokunarak Google\'a da bildirebilirsin.'], s: [
      ['Kısaca', 'Seamglow\'da hesap yok, kendi sunucusu da yok. Kişisel verilerini toplamıyoruz ve bize ulaşmıyor.'],
      ['Cihazında', 'Kayıtlı oyunun, rekorların ve ayarların cihazında kalır. Cihaz yedekleme açıksa kendi yedeğinin içinde yer alabilir.'],
      ['Reklamlar', 'Reklamlar Google AdMob\'dan gelir. Reklam gösterebilmek için Google; IP adresini (yaklaşık konumunu gösterebilir), cihaz ve uygulama bilgilerini, reklam etkileşimlerini ve tanılama verilerini alır. Reklamlar kişiselleştirilmez ve uygulama reklam kimliğini kullanmaz.'],
      ['Yurt dışı', 'Google bu verileri ülken dışındaki sunucularda işleyebilir.'],
      ['Seçimlerin', 'Kanunun gerektirdiği yerlerde reklamlar yüklenmeden önce tercihin sorulur; sonra Ayarlar\'dan değiştirebilirsin. Uygulamayı kaldırmak cihazda saklananları siler. Yaşadığın yere göre verilerine erişme, sildirme veya itiraz etme hakkın olabilir.'],
      ['Koruma ve saklama', 'Bu verilerin bizde kopyası yoktur. Google, bizimle olan sözleşmesi ve kendi gizlilik politikası gereği bu verileri korumak zorundadır; ne kadar saklanacağını Google belirler (aşağıdaki bağlantıya bak). Verilerin hakkında soru sormak veya tercihini geri çekmek için Ayarlar\'ı kullan ya da bize yaz.'],
      ['Çocuklar', 'Seamglow 13 yaşın altındaki çocuklara yönelik değildir.']] },
    es: { t: 'Privacidad', m: 'Cómo usa Google los datos de las apps', c: 'Contacto',
      h: ['Ayuda y contacto', '¿Una pregunta, un problema o una idea? Escríbenos:', 'Denunciar un anuncio', '¿Has visto un anuncio inapropiado o que no es adecuado para tu edad? Haz una captura y escríbenos; podemos bloquearlo. También puedes tocar la pequeña marca ⓘ del anuncio para denunciarlo a Google.'], s: [
      ['En resumen', 'Seamglow no tiene cuentas ni servidor propio. No recopilamos ni recibimos tus datos personales.'],
      ['En tu dispositivo', 'Tu partida, tus récords y tus ajustes se quedan en tu dispositivo. Si la copia de seguridad está activada, pueden formar parte de tu propia copia.'],
      ['Anuncios', 'Los anuncios son de Google AdMob. Para mostrarlos, Google recibe tu dirección IP (que puede indicar tu ubicación aproximada), información del dispositivo y de la app, interacciones con anuncios y diagnósticos. Los anuncios no son personalizados y la app no usa tu ID de publicidad.'],
      ['Otros países', 'Google puede tratar estos datos en servidores fuera de tu país.'],
      ['Tus opciones', 'Donde la ley lo exige, se te pregunta antes de cargar anuncios y puedes cambiar tu elección en Ajustes. Al desinstalar la app se borra lo guardado en el dispositivo. Según donde vivas, puedes tener derecho a acceder a tus datos, borrarlos u oponerte.'],
      ['Protección y conservación', 'No guardamos ninguna copia de estos datos. Google debe protegerlos según su acuerdo con nosotros y su propia política de privacidad, y decide cuánto tiempo los conserva (consulta el enlace de abajo). Para preguntar por tus datos o retirar tu elección, usa Ajustes o escríbenos.'],
      ['Menores', 'Seamglow no está dirigido a menores de 13 años.']] },
    de: { t: 'Datenschutz', m: 'Wie Google Daten aus Apps verwendet', c: 'Kontakt',
      h: ['Hilfe & Kontakt', 'Eine Frage, ein Problem oder eine Idee? Schreib uns:', 'Werbung melden', 'Hast du eine unangemessene oder nicht altersgerechte Werbung gesehen? Mach einen Screenshot und schreib uns; wir können sie sperren. Du kannst auch auf das kleine ⓘ in der Werbung tippen und sie Google melden.'], s: [
      ['Kurz gesagt', 'Seamglow hat keine Konten und keinen eigenen Server. Wir erheben und erhalten keine personenbezogenen Daten von dir.'],
      ['Auf deinem Gerät', 'Spielstand, Rekorde und Einstellungen bleiben auf deinem Gerät. Ist die Gerätesicherung aktiv, können sie Teil deiner eigenen Sicherung sein.'],
      ['Werbung', 'Die Werbung kommt von Google AdMob. Dafür erhält Google deine IP-Adresse (die deinen ungefähren Standort zeigen kann), Geräte- und App-Informationen, Interaktionen mit Werbung und Diagnosedaten. Die Werbung ist nicht personalisiert, und die App verwendet deine Werbe-ID nicht.'],
      ['Andere Länder', 'Google kann diese Daten auf Servern außerhalb deines Landes verarbeiten.'],
      ['Deine Wahl', 'Wo das Gesetz es verlangt, wirst du gefragt, bevor Werbung geladen wird, und kannst deine Wahl später in den Einstellungen ändern. Beim Deinstallieren wird alles auf dem Gerät Gespeicherte gelöscht. Je nach Wohnort hast du das Recht auf Auskunft, Löschung oder Widerspruch.'],
      ['Schutz und Speicherung', 'Wir haben keine Kopie dieser Daten. Google muss sie nach der Vereinbarung mit uns und der eigenen Datenschutzerklärung schützen und legt fest, wie lange sie gespeichert werden (siehe Link unten). Für Fragen zu deinen Daten oder zum Widerruf deiner Wahl nutze die Einstellungen oder schreib uns.'],
      ['Kinder', 'Seamglow richtet sich nicht an Kinder unter 13 Jahren.']] },
    fr: { t: 'Confidentialité', m: 'Comment Google utilise les données des applis', c: 'Contact',
      h: ['Aide et contact', 'Une question, un problème ou une idée ? Écris-nous :', 'Signaler une publicité', 'Tu as vu une publicité inappropriée ou inadaptée à ton âge ? Fais une capture d\'écran et écris-nous ; nous pouvons la bloquer. Tu peux aussi toucher le petit ⓘ sur la publicité pour la signaler à Google.'], s: [
      ['En bref', 'Seamglow n\'a ni compte ni serveur. Nous ne collectons pas et ne recevons pas tes données personnelles.'],
      ['Sur ton appareil', 'Ta partie, tes records et tes réglages restent sur ton appareil. Si la sauvegarde de l\'appareil est activée, ils peuvent faire partie de ta propre sauvegarde.'],
      ['Publicités', 'Les publicités viennent de Google AdMob. Pour les afficher, Google reçoit ton adresse IP (qui peut indiquer ta position approximative), des informations sur l\'appareil et l\'appli, les interactions avec les publicités et des diagnostics. Les publicités ne sont pas personnalisées et l\'appli n\'utilise pas ton identifiant publicitaire.'],
      ['Autres pays', 'Google peut traiter ces données sur des serveurs situés hors de ton pays.'],
      ['Tes choix', 'Là où la loi l\'exige, ton choix est demandé avant le chargement des publicités, et tu peux le modifier dans les Réglages. Désinstaller l\'appli efface ce qui est enregistré sur l\'appareil. Selon ton lieu de résidence, tu peux avoir le droit d\'accéder à tes données, de les effacer ou de t\'opposer.'],
      ['Protection et conservation', 'Nous ne gardons aucune copie de ces données. Google doit les protéger selon son accord avec nous et sa propre politique de confidentialité, et décide de leur durée de conservation (voir le lien ci-dessous). Pour toute question sur tes données ou pour retirer ton choix, utilise les Réglages ou écris-nous.'],
      ['Enfants', 'Seamglow ne s\'adresse pas aux enfants de moins de 13 ans.']] },
    pt: { t: 'Privacidade', m: 'Como o Google usa dados de apps', c: 'Contato',
      h: ['Ajuda e contato', 'Uma dúvida, um problema ou uma ideia? Escreva para nós:', 'Denunciar um anúncio', 'Viu um anúncio impróprio ou inadequado para a sua idade? Tire um print e escreva para nós; podemos bloqueá-lo. Você também pode tocar no pequeno ⓘ do anúncio para denunciá-lo ao Google.'], s: [
      ['Em resumo', 'O Seamglow não tem contas nem servidor próprio. Não coletamos nem recebemos seus dados pessoais.'],
      ['No seu aparelho', 'Seu jogo salvo, recordes e ajustes ficam no aparelho. Se o backup do aparelho estiver ativo, podem fazer parte do seu próprio backup.'],
      ['Anúncios', 'Os anúncios são do Google AdMob. Para exibi-los, o Google recebe seu endereço IP (que pode indicar sua localização aproximada), informações do aparelho e do app, interações com anúncios e diagnósticos. Os anúncios não são personalizados e o app não usa seu ID de publicidade.'],
      ['Outros países', 'O Google pode tratar esses dados em servidores fora do seu país.'],
      ['Suas escolhas', 'Onde a lei exige, perguntamos sua escolha antes de carregar anúncios, e você pode mudá-la nos Ajustes. Desinstalar o app apaga o que está salvo no aparelho. Dependendo de onde você mora, pode ter direito de acessar ou apagar seus dados, ou de se opor.'],
      ['Proteção e armazenamento', 'Não guardamos cópia desses dados. O Google deve protegê-los conforme o acordo conosco e a própria política de privacidade, e decide por quanto tempo ficam guardados (veja o link abaixo). Para perguntar sobre seus dados ou retirar sua escolha, use os Ajustes ou escreva para nós.'],
      ['Crianças', 'O Seamglow não é dirigido a menores de 13 anos.']] },
    it: { t: 'Privacy', m: 'Come Google utilizza i dati delle app', c: 'Contatto',
      h: ['Aiuto e contatti', 'Una domanda, un problema o un\'idea? Scrivici:', 'Segnala un annuncio', 'Hai visto un annuncio inappropriato o non adatto alla tua età? Fai uno screenshot e scrivici: possiamo bloccarlo. Puoi anche toccare il piccolo ⓘ sull\'annuncio per segnalarlo a Google.'], s: [
      ['In breve', 'Seamglow non ha account né un proprio server. Non raccogliamo e non riceviamo i tuoi dati personali.'],
      ['Sul tuo dispositivo', 'Partita salvata, record e impostazioni restano sul dispositivo. Se il backup del dispositivo è attivo, possono far parte del tuo backup.'],
      ['Annunci', 'Gli annunci sono di Google AdMob. Per mostrarli, Google riceve il tuo indirizzo IP (che può indicare la tua posizione approssimativa), informazioni su dispositivo e app, interazioni con gli annunci e dati diagnostici. Gli annunci non sono personalizzati e l\'app non usa il tuo ID pubblicità.'],
      ['Altri paesi', 'Google può trattare questi dati su server fuori dal tuo paese.'],
      ['Le tue scelte', 'Dove la legge lo richiede, ti viene chiesta una scelta prima di caricare gli annunci e puoi cambiarla nelle Impostazioni. Disinstallando l\'app si cancella ciò che è salvato sul dispositivo. In base a dove vivi, puoi avere il diritto di accedere ai dati, cancellarli od opporti.'],
      ['Protezione e conservazione', 'Non conserviamo copie di questi dati. Google deve proteggerli in base all\'accordo con noi e alla propria informativa sulla privacy, e decide per quanto tempo conservarli (vedi il link qui sotto). Per domande sui tuoi dati o per revocare la tua scelta, usa le Impostazioni o scrivici.'],
      ['Minori', 'Seamglow non è rivolto ai minori di 13 anni.']] },
    ja: { t: 'プライバシー', m: 'アプリのデータをGoogleが使う方法', c: '連絡先',
      h: ['ヘルプと連絡先', 'ご質問、不具合、ご意見はこちらまで：', '広告を報告', '不適切な広告や年齢に合わない広告を見ましたか？スクリーンショットを撮ってお送りください。こちらでブロックできます。広告の小さな ⓘ マークをタップして、Googleに報告することもできます。'], s: [
      ['概要', 'Seamglowにはアカウントも独自のサーバーもありません。個人データを収集したり受け取ったりしません。'],
      ['端末内のデータ', 'セーブデータ、記録、設定は端末内に保存されます。端末のバックアップがオンの場合、ご自身のバックアップに含まれることがあります。'],
      ['広告', '広告はGoogle AdMobが配信します。表示のため、GoogleはIPアドレス（おおよその位置がわかる場合があります）、端末とアプリの情報、広告の操作、診断データを受け取ります。広告はパーソナライズされず、アプリは広告IDを使用しません。'],
      ['国外での処理', 'Googleはこれらのデータをお住まいの国の外にあるサーバーで処理することがあります。'],
      ['選択と権利', '法律で必要な地域では、広告を読み込む前に選択をお聞きし、後から設定で変更できます。アプリを削除すると端末内のデータは消去されます。お住まいの地域により、データの開示、削除、異議申し立ての権利がある場合があります。'],
      ['保護と保存期間', '当方はこのデータのコピーを保持しません。Googleは当方との契約と自社のプライバシーポリシーに基づいてデータを保護する義務があり、保存期間はGoogleが定めます（下のリンクをご覧ください）。データに関するご質問や選択の取り消しは、設定から行うか、当方までご連絡ください。'],
      ['お子様', 'Seamglowは13歳未満のお子様を対象としていません。']] },
  };
  // fills an element with the text (plain text nodes only, no HTML strings)
  function render(box, lang) {
    const d = T[lang] || T.en, add = (tag, text, to) => { const e = document.createElement(tag); e.textContent = text; (to || box).appendChild(e); return e; };
    box.textContent = ''; box.lang = T[lang] ? lang : 'en'; 
    add('h1', d.t);
    for (const [h, p] of d.s) { add('h2', h); add('p', p); }
    const a = add('a', d.m, add('p', '')); a.href = GOOGLE; a.target = '_blank'; a.rel = 'noopener';
    if (CONTACT) add('p', d.c + ': ' + CONTACT);
    add('small', 'Seamglow · ' + DATE);
  }
  function renderHelp(box, lang, ver) {
    const d = T[lang] || T.en, add = (tag, text, to) => { const e = document.createElement(tag); e.textContent = text; (to || box).appendChild(e); return e; };
    const mail = subject => { const a = add('a', MAIL, add('p', '')); a.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject); };
    const v = 'Seamglow' + (ver ? ' ' + ver : '');
    box.textContent = ''; box.lang = T[lang] ? lang : 'en';
    add('h1', d.h[0]); add('p', d.h[1]); mail(v);
    add('h2', d.h[2]); add('p', d.h[3]); mail(v + ' - ad report');
    add('h2', d.s[1][0]); add('p', d.s[1][1]);   // where the saved game is kept
    add('small', 'Seamglow · KSK Gameworks');
  }
  window.PRIVACY = { renderHelp, helpTitle: lang => (T[lang] || T.en).h[0], T, render, title: lang => (T[lang] || T.en).t, hasContact: !!CONTACT };
})();
