// Bumpguin privacy text, one source for the in-app page (Settings) and the public web page (privacy.html).
// Each language: t = title, s = [heading, text] pairs, m = label of Google's page, c = label before the contact address,
// h = the "Help & contact" page: title, question, ad report heading and text.
// Keep every statement true for the shipped app: change the app, change this text.
(function () {
  const CONTACT = 'KSK Gameworks, contact.kskstudio@gmail.com';   // publisher name and public contact address
  const DATE = '2026-12-25';
  const GOOGLE = 'https://policies.google.com/technologies/partner-sites';
  const MAIL = 'contact.kskstudio@gmail.com';
  const T = {
    en: { t: 'Privacy', m: 'How Google uses data from apps', c: 'Contact',
      h: ['Help & contact', 'A question, a problem or an idea? Write to us:', 'Report an ad', 'Did you see an ad that is inappropriate or not right for your age? Take a screenshot and write to us; we can block it. You can also tap the small ⓘ mark on the ad to report it to Google.'], s: [
      ['In short', 'Bumpguin has no accounts and no server of its own. We do not collect or receive your personal data.'],
      ['On your device', 'Your saved game, records and settings stay on your device. If device backup is on, they may be part of your own backup.'],
      ['Ads', 'Ads come from Google AdMob. To show them, Google receives your IP address (which can show your approximate location), device and app information, ad interactions and diagnostics. Ads are not personalised, and the app does not use your advertising ID.'],
      ['Other countries', 'Google may process this data on servers outside your country.'],
      ['Your choices', 'Where the law requires it, you are asked for your choice before ads are loaded, and you can change it later in Settings. Uninstalling the app deletes what is stored on the device. Depending on where you live, you may have the right to access or delete your data, or to object.'],
      ['Protection and storage', 'We keep no copy of this data. Google must protect it under its agreement with us and its own privacy policy, and decides how long it is kept (see the link below). To ask about your data or withdraw your choice, use Settings or write to us.'],
      ['Children', 'Bumpguin is not directed at children under 13.']] },
    tr: { t: 'Gizlilik', m: 'Google uygulamalardan gelen verileri nasıl kullanır', c: 'İletişim',
      h: ['Yardım ve iletişim', 'Sorun, önerin ya da takıldığın bir yer mi var? Bize yaz:', 'Reklam bildir', 'Uygunsuz ya da yaşına uygun olmayan bir reklam mı gördün? Ekran görüntüsü alıp bize yaz, o reklamı engelleyebiliriz. Reklamın üstündeki küçük ⓘ işaretine dokunarak Google\'a da bildirebilirsin.'], s: [
      ['Kısaca', 'Bumpguin\'de hesap yok, kendi sunucusu da yok. Kişisel verilerini toplamıyoruz ve bize ulaşmıyor.'],
      ['Cihazında', 'Kayıtlı oyunun, rekorların ve ayarların cihazında kalır. Cihaz yedekleme açıksa kendi yedeğinin içinde yer alabilir.'],
      ['Reklamlar', 'Reklamlar Google AdMob\'dan gelir. Reklam gösterebilmek için Google; IP adresini (yaklaşık konumunu gösterebilir), cihaz ve uygulama bilgilerini, reklam etkileşimlerini ve tanılama verilerini alır. Reklamlar kişiselleştirilmez ve uygulama reklam kimliğini kullanmaz.'],
      ['Yurt dışı', 'Google bu verileri ülken dışındaki sunucularda işleyebilir.'],
      ['Seçimlerin', 'Kanunun gerektirdiği yerlerde reklamlar yüklenmeden önce tercihin sorulur; sonra Ayarlar\'dan değiştirebilirsin. Uygulamayı kaldırmak cihazda saklananları siler. Yaşadığın yere göre verilerine erişme, sildirme veya itiraz etme hakkın olabilir.'],
      ['Koruma ve saklama', 'Bu verilerin bizde kopyası yoktur. Google, bizimle olan sözleşmesi ve kendi gizlilik politikası gereği bu verileri korumak zorundadır; ne kadar saklanacağını Google belirler (aşağıdaki bağlantıya bak). Verilerin hakkında soru sormak veya tercihini geri çekmek için Ayarlar\'ı kullan ya da bize yaz.'],
      ['Çocuklar', 'Bumpguin 13 yaşın altındaki çocuklara yönelik değildir.']] },
    es: { t: 'Privacidad', m: 'Cómo usa Google los datos de las apps', c: 'Contacto',
      h: ['Ayuda y contacto', '¿Una pregunta, un problema o una idea? Escríbenos:', 'Denunciar un anuncio', '¿Has visto un anuncio inapropiado o que no es adecuado para tu edad? Haz una captura y escríbenos; podemos bloquearlo. También puedes tocar la pequeña marca ⓘ del anuncio para denunciarlo a Google.'], s: [
      ['En resumen', 'Bumpguin no tiene cuentas ni servidor propio. No recopilamos ni recibimos tus datos personales.'],
      ['En tu dispositivo', 'Tu partida, tus récords y tus ajustes se quedan en tu dispositivo. Si la copia de seguridad está activada, pueden formar parte de tu propia copia.'],
      ['Anuncios', 'Los anuncios son de Google AdMob. Para mostrarlos, Google recibe tu dirección IP (que puede indicar tu ubicación aproximada), información del dispositivo y de la app, interacciones con anuncios y diagnósticos. Los anuncios no son personalizados y la app no usa tu ID de publicidad.'],
      ['Otros países', 'Google puede tratar estos datos en servidores fuera de tu país.'],
      ['Tus opciones', 'Donde la ley lo exige, se te pregunta antes de cargar anuncios y puedes cambiar tu elección en Ajustes. Al desinstalar la app se borra lo guardado en el dispositivo. Según donde vivas, puedes tener derecho a acceder a tus datos, borrarlos u oponerte.'],
      ['Protección y conservación', 'No guardamos ninguna copia de estos datos. Google debe protegerlos según su acuerdo con nosotros y su propia política de privacidad, y decide cuánto tiempo los conserva (consulta el enlace de abajo). Para preguntar por tus datos o retirar tu elección, usa Ajustes o escríbenos.'],
      ['Menores', 'Bumpguin no está dirigido a menores de 13 años.']] },
    de: { t: 'Datenschutz', m: 'Wie Google Daten aus Apps verwendet', c: 'Kontakt',
      h: ['Hilfe & Kontakt', 'Eine Frage, ein Problem oder eine Idee? Schreib uns:', 'Werbung melden', 'Hast du eine unangemessene oder nicht altersgerechte Werbung gesehen? Mach einen Screenshot und schreib uns; wir können sie sperren. Du kannst auch auf das kleine ⓘ in der Werbung tippen und sie Google melden.'], s: [
      ['Kurz gesagt', 'Bumpguin hat keine Konten und keinen eigenen Server. Wir erheben und erhalten keine personenbezogenen Daten von dir.'],
      ['Auf deinem Gerät', 'Spielstand, Rekorde und Einstellungen bleiben auf deinem Gerät. Ist die Gerätesicherung aktiv, können sie Teil deiner eigenen Sicherung sein.'],
      ['Werbung', 'Die Werbung kommt von Google AdMob. Dafür erhält Google deine IP-Adresse (die deinen ungefähren Standort zeigen kann), Geräte- und App-Informationen, Interaktionen mit Werbung und Diagnosedaten. Die Werbung ist nicht personalisiert, und die App verwendet deine Werbe-ID nicht.'],
      ['Andere Länder', 'Google kann diese Daten auf Servern außerhalb deines Landes verarbeiten.'],
      ['Deine Wahl', 'Wo das Gesetz es verlangt, wirst du gefragt, bevor Werbung geladen wird, und kannst deine Wahl später in den Einstellungen ändern. Beim Deinstallieren wird alles auf dem Gerät Gespeicherte gelöscht. Je nach Wohnort hast du das Recht auf Auskunft, Löschung oder Widerspruch.'],
      ['Schutz und Speicherung', 'Wir haben keine Kopie dieser Daten. Google muss sie nach der Vereinbarung mit uns und der eigenen Datenschutzerklärung schützen und legt fest, wie lange sie gespeichert werden (siehe Link unten). Für Fragen zu deinen Daten oder zum Widerruf deiner Wahl nutze die Einstellungen oder schreib uns.'],
      ['Kinder', 'Bumpguin richtet sich nicht an Kinder unter 13 Jahren.']] },
    fr: { t: 'Confidentialité', m: 'Comment Google utilise les données des applis', c: 'Contact',
      h: ['Aide et contact', 'Une question, un problème ou une idée ? Écris-nous :', 'Signaler une publicité', 'Tu as vu une publicité inappropriée ou inadaptée à ton âge ? Fais une capture d\'écran et écris-nous ; nous pouvons la bloquer. Tu peux aussi toucher le petit ⓘ sur la publicité pour la signaler à Google.'], s: [
      ['En bref', 'Bumpguin n\'a ni compte ni serveur. Nous ne collectons pas et ne recevons pas tes données personnelles.'],
      ['Sur ton appareil', 'Ta partie, tes records et tes réglages restent sur ton appareil. Si la sauvegarde de l\'appareil est activée, ils peuvent faire partie de ta propre sauvegarde.'],
      ['Publicités', 'Les publicités viennent de Google AdMob. Pour les afficher, Google reçoit ton adresse IP (qui peut indiquer ta position approximative), des informations sur l\'appareil et l\'appli, les interactions avec les publicités et des diagnostics. Les publicités ne sont pas personnalisées et l\'appli n\'utilise pas ton identifiant publicitaire.'],
      ['Autres pays', 'Google peut traiter ces données sur des serveurs situés hors de ton pays.'],
      ['Tes choix', 'Là où la loi l\'exige, ton choix est demandé avant le chargement des publicités, et tu peux le modifier dans les Réglages. Désinstaller l\'appli efface ce qui est enregistré sur l\'appareil. Selon ton lieu de résidence, tu peux avoir le droit d\'accéder à tes données, de les effacer ou de t\'opposer.'],
      ['Protection et conservation', 'Nous ne gardons aucune copie de ces données. Google doit les protéger selon son accord avec nous et sa propre politique de confidentialité, et décide de leur durée de conservation (voir le lien ci-dessous). Pour toute question sur tes données ou pour retirer ton choix, utilise les Réglages ou écris-nous.'],
      ['Enfants', 'Bumpguin ne s\'adresse pas aux enfants de moins de 13 ans.']] },
    pt: { t: 'Privacidade', m: 'Como o Google usa dados de apps', c: 'Contato',
      h: ['Ajuda e contato', 'Uma dúvida, um problema ou uma ideia? Escreva para nós:', 'Denunciar um anúncio', 'Viu um anúncio impróprio ou inadequado para a sua idade? Tire um print e escreva para nós; podemos bloqueá-lo. Você também pode tocar no pequeno ⓘ do anúncio para denunciá-lo ao Google.'], s: [
      ['Em resumo', 'O Bumpguin não tem contas nem servidor próprio. Não coletamos nem recebemos seus dados pessoais.'],
      ['No seu aparelho', 'Seu jogo salvo, recordes e ajustes ficam no aparelho. Se o backup do aparelho estiver ativo, podem fazer parte do seu próprio backup.'],
      ['Anúncios', 'Os anúncios são do Google AdMob. Para exibi-los, o Google recebe seu endereço IP (que pode indicar sua localização aproximada), informações do aparelho e do app, interações com anúncios e diagnósticos. Os anúncios não são personalizados e o app não usa seu ID de publicidade.'],
      ['Outros países', 'O Google pode tratar esses dados em servidores fora do seu país.'],
      ['Suas escolhas', 'Onde a lei exige, perguntamos sua escolha antes de carregar anúncios, e você pode mudá-la nos Ajustes. Desinstalar o app apaga o que está salvo no aparelho. Dependendo de onde você mora, pode ter direito de acessar ou apagar seus dados, ou de se opor.'],
      ['Proteção e armazenamento', 'Não guardamos cópia desses dados. O Google deve protegê-los conforme o acordo conosco e a própria política de privacidade, e decide por quanto tempo ficam guardados (veja o link abaixo). Para perguntar sobre seus dados ou retirar sua escolha, use os Ajustes ou escreva para nós.'],
      ['Crianças', 'O Bumpguin não é dirigido a menores de 13 anos.']] },
    it: { t: 'Privacy', m: 'Come Google utilizza i dati delle app', c: 'Contatto',
      h: ['Aiuto e contatti', 'Una domanda, un problema o un\'idea? Scrivici:', 'Segnala un annuncio', 'Hai visto un annuncio inappropriato o non adatto alla tua età? Fai uno screenshot e scrivici: possiamo bloccarlo. Puoi anche toccare il piccolo ⓘ sull\'annuncio per segnalarlo a Google.'], s: [
      ['In breve', 'Bumpguin non ha account né un proprio server. Non raccogliamo e non riceviamo i tuoi dati personali.'],
      ['Sul tuo dispositivo', 'Partita salvata, record e impostazioni restano sul dispositivo. Se il backup del dispositivo è attivo, possono far parte del tuo backup.'],
      ['Annunci', 'Gli annunci sono di Google AdMob. Per mostrarli, Google riceve il tuo indirizzo IP (che può indicare la tua posizione approssimativa), informazioni su dispositivo e app, interazioni con gli annunci e dati diagnostici. Gli annunci non sono personalizzati e l\'app non usa il tuo ID pubblicità.'],
      ['Altri paesi', 'Google può trattare questi dati su server fuori dal tuo paese.'],
      ['Le tue scelte', 'Dove la legge lo richiede, ti viene chiesta una scelta prima di caricare gli annunci e puoi cambiarla nelle Impostazioni. Disinstallando l\'app si cancella ciò che è salvato sul dispositivo. In base a dove vivi, puoi avere il diritto di accedere ai dati, cancellarli od opporti.'],
      ['Protezione e conservazione', 'Non conserviamo copie di questi dati. Google deve proteggerli in base all\'accordo con noi e alla propria informativa sulla privacy, e decide per quanto tempo conservarli (vedi il link qui sotto). Per domande sui tuoi dati o per revocare la tua scelta, usa le Impostazioni o scrivici.'],
      ['Minori', 'Bumpguin non è rivolto ai minori di 13 anni.']] },
    ja: { t: 'プライバシー', m: 'アプリのデータをGoogleが使う方法', c: '連絡先',
      h: ['ヘルプと連絡先', 'ご質問、不具合、ご意見はこちらまで：', '広告を報告', '不適切な広告や年齢に合わない広告を見ましたか？スクリーンショットを撮ってお送りください。こちらでブロックできます。広告の小さな ⓘ マークをタップして、Googleに報告することもできます。'], s: [
      ['概要', 'Bumpguinにはアカウントも独自のサーバーもありません。個人データを収集したり受け取ったりしません。'],
      ['端末内のデータ', 'セーブデータ、記録、設定は端末内に保存されます。端末のバックアップがオンの場合、ご自身のバックアップに含まれることがあります。'],
      ['広告', '広告はGoogle AdMobが配信します。表示のため、GoogleはIPアドレス（おおよその位置がわかる場合があります）、端末とアプリの情報、広告の操作、診断データを受け取ります。広告はパーソナライズされず、アプリは広告IDを使用しません。'],
      ['国外での処理', 'Googleはこれらのデータをお住まいの国の外にあるサーバーで処理することがあります。'],
      ['選択と権利', '法律で必要な地域では、広告を読み込む前に選択をお聞きし、後から設定で変更できます。アプリを削除すると端末内のデータは消去されます。お住まいの地域により、データの開示、削除、異議申し立ての権利がある場合があります。'],
      ['保護と保存期間', '当方はこのデータのコピーを保持しません。Googleは当方との契約と自社のプライバシーポリシーに基づいてデータを保護する義務があり、保存期間はGoogleが定めます（下のリンクをご覧ください）。データに関するご質問や選択の取り消しは、設定から行うか、当方までご連絡ください。'],
      ['お子様', 'Bumpguinは13歳未満のお子様を対象としていません。']] },
    ru: { t: 'Конфиденциальность', m: 'Как Google использует данные приложений', c: 'Контакт',
      h: ['Помощь и контакты', 'Вопрос, проблема или идея? Напишите нам:', 'Пожаловаться на рекламу', 'Увидели неприемлемую или не подходящую по возрасту рекламу? Сделайте снимок экрана и напишите нам: мы можем её заблокировать. Также можно нажать на маленький значок ⓘ на рекламе и пожаловаться в Google.'], s: [
      ['Коротко', 'В Bumpguin нет аккаунтов и собственного сервера. Мы не собираем и не получаем ваши персональные данные.'],
      ['На устройстве', 'Сохранённая игра, рекорды и настройки остаются на устройстве. Если включено резервное копирование, они могут попасть в вашу собственную копию.'],
      ['Реклама', 'Рекламу показывает Google AdMob. Для этого Google получает ваш IP-адрес (по нему можно определить примерное местоположение), сведения об устройстве и приложении, действия с рекламой и диагностику. Реклама не персонализирована, приложение не использует рекламный идентификатор.'],
      ['Другие страны', 'Google может обрабатывать эти данные на серверах за пределами вашей страны.'],
      ['Ваш выбор', 'Там, где этого требует закон, вас спросят до загрузки рекламы; выбор можно изменить в настройках. При удалении приложения данные на устройстве стираются. В зависимости от места жительства вы можете иметь право на доступ к данным, их удаление или возражение.'],
      ['Защита и хранение', 'Мы не храним копий этих данных. Google обязан защищать их по соглашению с нами и согласно своей политике конфиденциальности и сам определяет срок хранения (см. ссылку ниже). Чтобы задать вопрос о данных или отозвать свой выбор, откройте настройки или напишите нам.'],
      ['Дети', 'Bumpguin не предназначен для детей младше 13 лет.']] },
    ko: { t: '개인정보', m: 'Google이 앱의 데이터를 사용하는 방법', c: '연락처',
      h: ['도움말 및 문의', '질문, 문제, 아이디어가 있나요? 여기로 보내 주세요:', '광고 신고', '부적절하거나 연령에 맞지 않는 광고를 보셨나요? 화면을 캡처해 보내 주시면 차단할 수 있습니다. 광고의 작은 ⓘ 표시를 눌러 Google에 신고할 수도 있습니다.'], s: [
      ['요약', 'Bumpguin에는 계정도 자체 서버도 없습니다. 개인정보를 수집하거나 전달받지 않습니다.'],
      ['기기 안의 데이터', '저장된 게임, 기록, 설정은 기기에만 보관됩니다. 기기 백업이 켜져 있으면 본인의 백업에 포함될 수 있습니다.'],
      ['광고', '광고는 Google AdMob이 제공합니다. 광고를 표시하기 위해 Google은 IP 주소(대략적인 위치를 나타낼 수 있음), 기기 및 앱 정보, 광고 상호작용, 진단 데이터를 받습니다. 광고는 맞춤형이 아니며 앱은 광고 ID를 사용하지 않습니다.'],
      ['국외 처리', 'Google은 이 데이터를 거주 국가 밖의 서버에서 처리할 수 있습니다.'],
      ['선택과 권리', '법률에서 요구하는 지역에서는 광고를 불러오기 전에 선택을 묻고, 나중에 설정에서 바꿀 수 있습니다. 앱을 삭제하면 기기에 저장된 내용이 지워집니다. 거주 지역에 따라 데이터 열람, 삭제, 거부 권리가 있을 수 있습니다.'],
      ['보호와 보관', '저희는 이 데이터의 사본을 보관하지 않습니다. Google은 저희와의 계약과 자체 개인정보처리방침에 따라 데이터를 보호해야 하며, 보관 기간은 Google이 정합니다(아래 링크 참고). 데이터에 관한 문의나 선택 철회는 설정을 이용하거나 저희에게 연락해 주세요.'],
      ['어린이', 'Bumpguin은 13세 미만 어린이를 대상으로 하지 않습니다.']] },
    zh: { t: '隐私', m: 'Google 如何使用应用中的数据', c: '联系方式',
      h: ['帮助与联系', '有问题、故障或想法？写信给我们：', '举报广告', '看到不当或不适合你年龄的广告？请截图并写信给我们，我们可以屏蔽它。你也可以点击广告上的小 ⓘ 标记，向 Google 举报。'], s: [
      ['概要', 'Bumpguin 没有账号，也没有自己的服务器。我们不收集也不会收到你的个人数据。'],
      ['在你的设备上', '游戏存档、纪录和设置只保存在你的设备上。如果开启了设备备份，它们可能会包含在你自己的备份中。'],
      ['广告', '广告由 Google AdMob 提供。为展示广告，Google 会收到你的 IP 地址（可显示大致位置）、设备和应用信息、广告互动以及诊断数据。广告不是个性化的，应用不使用你的广告 ID。'],
      ['境外处理', 'Google 可能会在你所在国家/地区以外的服务器上处理这些数据。'],
      ['你的选择', '在法律要求的地区，加载广告前会先征求你的选择，之后可在设置中更改。卸载应用会删除设备上保存的内容。根据你的居住地，你可能有权访问、删除数据或提出反对。'],
      ['保护与保存', '我们不保留这些数据的副本。Google 须依据与我们的协议及其自身的隐私政策保护数据，并决定保存期限（见下方链接）。如需询问你的数据或撤回选择，请使用设置或写信给我们。'],
      ['儿童', 'Bumpguin 不面向 13 岁以下儿童。']] },
    id: { t: 'Privasi', m: 'Cara Google menggunakan data dari aplikasi', c: 'Kontak',
      h: ['Bantuan & kontak', 'Ada pertanyaan, masalah, atau ide? Tulis kepada kami:', 'Laporkan iklan', 'Melihat iklan yang tidak pantas atau tidak sesuai usiamu? Ambil tangkapan layar dan kirim kepada kami; kami bisa memblokirnya. Kamu juga bisa mengetuk tanda kecil ⓘ pada iklan untuk melaporkannya ke Google.'], s: [
      ['Singkatnya', 'Bumpguin tidak punya akun maupun server sendiri. Kami tidak mengumpulkan atau menerima data pribadimu.'],
      ['Di perangkatmu', 'Permainan tersimpan, rekor, dan pengaturan tetap di perangkatmu. Jika cadangan perangkat aktif, semuanya bisa ikut dalam cadanganmu sendiri.'],
      ['Iklan', 'Iklan berasal dari Google AdMob. Untuk menampilkannya, Google menerima alamat IP (yang dapat menunjukkan perkiraan lokasi), informasi perangkat dan aplikasi, interaksi iklan, serta diagnostik. Iklan tidak dipersonalisasi dan aplikasi tidak memakai ID iklanmu.'],
      ['Negara lain', 'Google dapat memproses data ini di server di luar negaramu.'],
      ['Pilihanmu', 'Jika hukum mewajibkannya, pilihanmu ditanyakan sebelum iklan dimuat dan bisa diubah di Pengaturan. Menghapus aplikasi akan menghapus yang tersimpan di perangkat. Tergantung tempat tinggalmu, kamu mungkin berhak mengakses, menghapus, atau menolak pemrosesan data.'],
      ['Perlindungan dan penyimpanan', 'Kami tidak menyimpan salinan data ini. Google wajib melindunginya berdasarkan perjanjian dengan kami dan kebijakan privasinya sendiri, serta menentukan berapa lama data disimpan (lihat tautan di bawah). Untuk bertanya tentang datamu atau menarik pilihanmu, buka Pengaturan atau tulis kepada kami.'],
      ['Anak-anak', 'Bumpguin tidak ditujukan untuk anak di bawah 13 tahun.']] },
    hi: { t: 'गोपनीयता', m: 'Google ऐप्स के डेटा का उपयोग कैसे करता है', c: 'संपर्क',
      h: ['मदद और संपर्क', 'कोई सवाल, समस्या या सुझाव है? हमें लिखें:', 'विज्ञापन की शिकायत करें', 'कोई अनुचित या आपकी उम्र के लिए गलत विज्ञापन दिखा? स्क्रीनशॉट लेकर हमें भेजें, हम उसे ब्लॉक कर सकते हैं। विज्ञापन पर बने छोटे ⓘ निशान को दबाकर Google से भी शिकायत कर सकते हैं।'], s: [
      ['संक्षेप में', 'Bumpguin में न खाते हैं, न हमारा कोई सर्वर। हम आपका निजी डेटा न इकट्ठा करते हैं, न पाते हैं।'],
      ['आपके डिवाइस पर', 'सेव किया गेम, रिकॉर्ड और सेटिंग्स आपके डिवाइस पर ही रहते हैं। डिवाइस बैकअप चालू हो तो ये आपके अपने बैकअप में शामिल हो सकते हैं।'],
      ['विज्ञापन', 'विज्ञापन Google AdMob से आते हैं। इन्हें दिखाने के लिए Google को आपका IP पता (जिससे अनुमानित स्थान पता चल सकता है), डिवाइस और ऐप की जानकारी, विज्ञापन से जुड़ी गतिविधि और डायग्नोस्टिक डेटा मिलता है। विज्ञापन आपके हिसाब से नहीं चुने जाते और ऐप आपकी विज्ञापन ID का उपयोग नहीं करता।'],
      ['दूसरे देश', 'Google इस डेटा को आपके देश के बाहर के सर्वर पर प्रोसेस कर सकता है।'],
      ['आपके विकल्प', 'जहाँ कानून में ज़रूरी है, विज्ञापन लोड होने से पहले आपकी पसंद पूछी जाती है, जिसे बाद में सेटिंग्स में बदल सकते हैं। ऐप हटाने पर डिवाइस में सेव सब कुछ मिट जाता है। आप जहाँ रहते हैं, उसके अनुसार आपको डेटा देखने, मिटाने या आपत्ति करने का अधिकार हो सकता है।'],
      ['सुरक्षा और भंडारण', 'हम इस डेटा की कोई कॉपी नहीं रखते। Google को हमारे साथ हुए समझौते और अपनी गोपनीयता नीति के तहत इसकी सुरक्षा करनी होती है और डेटा कितने समय तक रखा जाए, यह वही तय करता है (नीचे दिया लिंक देखें)। अपने डेटा के बारे में पूछने या अपनी पसंद वापस लेने के लिए सेटिंग्स खोलें या हमें लिखें।'],
      ['बच्चे', 'Bumpguin 13 साल से कम उम्र के बच्चों के लिए नहीं है।']] },
    ar: { t: 'الخصوصية', m: 'كيف تستخدم Google بيانات التطبيقات', c: 'للتواصل',
      h: ['المساعدة والتواصل', 'لديك سؤال أو مشكلة أو فكرة؟ راسلنا:', 'الإبلاغ عن إعلان', 'هل رأيت إعلانًا غير لائق أو غير مناسب لعمرك؟ التقط صورة للشاشة وراسلنا، ويمكننا حظره. يمكنك أيضًا لمس علامة ⓘ الصغيرة على الإعلان للإبلاغ عنه إلى Google.'], s: [
      ['باختصار', 'لا توجد في Bumpguin حسابات ولا خادم خاص بنا. نحن لا نجمع بياناتك الشخصية ولا نتلقاها.'],
      ['على جهازك', 'تبقى لعبتك المحفوظة وأرقامك القياسية وإعداداتك على جهازك. إذا كان النسخ الاحتياطي مفعّلًا فقد تكون ضمن نسختك الاحتياطية الخاصة.'],
      ['الإعلانات', 'تأتي الإعلانات من Google AdMob. لعرضها تتلقى Google عنوان IP (الذي قد يدل على موقعك التقريبي) ومعلومات الجهاز والتطبيق والتفاعل مع الإعلانات وبيانات التشخيص. الإعلانات غير مخصّصة، ولا يستخدم التطبيق معرّف الإعلانات الخاص بك.'],
      ['دول أخرى', 'قد تعالج Google هذه البيانات على خوادم خارج بلدك.'],
      ['خياراتك', 'حيث يشترط القانون ذلك، نسألك عن اختيارك قبل تحميل الإعلانات، ويمكنك تغييره لاحقًا من الإعدادات. إلغاء تثبيت التطبيق يحذف ما هو محفوظ على الجهاز. وبحسب مكان إقامتك قد يحق لك الوصول إلى بياناتك أو حذفها أو الاعتراض.'],
      ['الحماية والتخزين', 'لا نحتفظ بأي نسخة من هذه البيانات. يلتزم Google بحمايتها بموجب اتفاقه معنا وسياسة الخصوصية الخاصة به، وهو من يحدد مدة الاحتفاظ بها (انظر الرابط أدناه). للسؤال عن بياناتك أو لسحب اختيارك، استخدم الإعدادات أو راسلنا.'],
      ['الأطفال', 'لعبة Bumpguin غير موجّهة للأطفال دون 13 عامًا.']] },
    vi: { t: 'Quyền riêng tư', m: 'Cách Google sử dụng dữ liệu từ ứng dụng', c: 'Liên hệ',
      h: ['Trợ giúp & liên hệ', 'Có câu hỏi, sự cố hay ý tưởng? Hãy viết cho chúng tôi:', 'Báo cáo quảng cáo', 'Bạn thấy quảng cáo không phù hợp hoặc không hợp với độ tuổi? Hãy chụp màn hình và gửi cho chúng tôi; chúng tôi có thể chặn quảng cáo đó. Bạn cũng có thể chạm vào dấu ⓘ nhỏ trên quảng cáo để báo cáo cho Google.'], s: [
      ['Tóm tắt', 'Bumpguin không có tài khoản và không có máy chủ riêng. Chúng tôi không thu thập hay nhận dữ liệu cá nhân của bạn.'],
      ['Trên thiết bị của bạn', 'Ván chơi đã lưu, kỷ lục và cài đặt nằm trên thiết bị của bạn. Nếu bật sao lưu thiết bị, chúng có thể nằm trong bản sao lưu của chính bạn.'],
      ['Quảng cáo', 'Quảng cáo do Google AdMob cung cấp. Để hiển thị, Google nhận địa chỉ IP (có thể cho biết vị trí gần đúng), thông tin thiết bị và ứng dụng, tương tác với quảng cáo và dữ liệu chẩn đoán. Quảng cáo không được cá nhân hóa và ứng dụng không dùng ID quảng cáo của bạn.'],
      ['Quốc gia khác', 'Google có thể xử lý dữ liệu này trên máy chủ ngoài quốc gia của bạn.'],
      ['Lựa chọn của bạn', 'Ở nơi luật yêu cầu, bạn được hỏi trước khi tải quảng cáo và có thể đổi lựa chọn trong Cài đặt. Gỡ ứng dụng sẽ xóa những gì lưu trên thiết bị. Tùy nơi bạn sống, bạn có thể có quyền truy cập, xóa dữ liệu hoặc phản đối.'],
      ['Bảo vệ và lưu trữ', 'Chúng tôi không giữ bản sao nào của dữ liệu này. Google phải bảo vệ dữ liệu theo thỏa thuận với chúng tôi và chính sách quyền riêng tư của Google, đồng thời quyết định thời gian lưu giữ (xem liên kết bên dưới). Để hỏi về dữ liệu của bạn hoặc rút lại lựa chọn, hãy dùng Cài đặt hoặc viết cho chúng tôi.'],
      ['Trẻ em', 'Bumpguin không dành cho trẻ em dưới 13 tuổi.']] },
    th: { t: 'ความเป็นส่วนตัว', m: 'Google ใช้ข้อมูลจากแอปอย่างไร', c: 'ติดต่อ',
      h: ['ช่วยเหลือและติดต่อ', 'มีคำถาม ปัญหา หรือไอเดียไหม? เขียนถึงเรา:', 'รายงานโฆษณา', 'เห็นโฆษณาที่ไม่เหมาะสมหรือไม่เหมาะกับอายุของคุณไหม? จับภาพหน้าจอแล้วส่งถึงเรา เราบล็อกโฆษณานั้นได้ หรือแตะเครื่องหมาย ⓘ เล็ก ๆ บนโฆษณาเพื่อรายงานต่อ Google'], s: [
      ['สรุป', 'Bumpguin ไม่มีบัญชีและไม่มีเซิร์ฟเวอร์ของตัวเอง เราไม่เก็บและไม่ได้รับข้อมูลส่วนบุคคลของคุณ'],
      ['บนอุปกรณ์ของคุณ', 'เกมที่บันทึก สถิติ และการตั้งค่าจะอยู่ในอุปกรณ์ของคุณ หากเปิดการสำรองข้อมูลอุปกรณ์ไว้ ข้อมูลเหล่านี้อาจอยู่ในข้อมูลสำรองของคุณเอง'],
      ['โฆษณา', 'โฆษณามาจาก Google AdMob เพื่อแสดงโฆษณา Google จะได้รับที่อยู่ IP (ซึ่งอาจบอกตำแหน่งโดยประมาณ) ข้อมูลอุปกรณ์และแอป การโต้ตอบกับโฆษณา และข้อมูลการวินิจฉัย โฆษณาไม่ได้ปรับตามบุคคล และแอปไม่ใช้รหัสโฆษณาของคุณ'],
      ['ประเทศอื่น', 'Google อาจประมวลผลข้อมูลนี้บนเซิร์ฟเวอร์นอกประเทศของคุณ'],
      ['ทางเลือกของคุณ', 'ในพื้นที่ที่กฎหมายกำหนด เราจะถามความยินยอมก่อนโหลดโฆษณา และคุณเปลี่ยนได้ภายหลังในการตั้งค่า การถอนการติดตั้งแอปจะลบสิ่งที่บันทึกไว้ในอุปกรณ์ คุณอาจมีสิทธิ์เข้าถึง ลบ หรือคัดค้านการใช้ข้อมูล ทั้งนี้ขึ้นอยู่กับที่ที่คุณอยู่'],
      ['การคุ้มครองและการเก็บรักษา', 'เราไม่เก็บสำเนาข้อมูลนี้ Google ต้องคุ้มครองข้อมูลตามข้อตกลงกับเราและนโยบายความเป็นส่วนตัวของตนเอง และเป็นผู้กำหนดระยะเวลาการเก็บ (ดูลิงก์ด้านล่าง) หากต้องการสอบถามเรื่องข้อมูลของคุณหรือถอนความยินยอม ให้ใช้การตั้งค่าหรือเขียนถึงเรา'],
      ['เด็ก', 'Bumpguin ไม่ได้มุ่งเป้าไปที่เด็กอายุต่ำกว่า 13 ปี']] },
  };
  // fills an element with the text (plain text nodes only, no HTML strings)
  function render(box, lang) {
    const d = T[lang] || T.en, add = (tag, text, to) => { const e = document.createElement(tag); e.textContent = text; (to || box).appendChild(e); return e; };
    box.textContent = ''; box.lang = T[lang] ? lang : 'en'; box.dir = lang === 'ar' ? 'rtl' : 'ltr';
    add('h1', d.t);
    for (const [h, p] of d.s) { add('h2', h); add('p', p); }
    const a = add('a', d.m, add('p', '')); a.href = GOOGLE; a.target = '_blank'; a.rel = 'noopener';
    if (CONTACT) add('p', d.c + ': ' + CONTACT);
    add('small', 'Bumpguin · ' + DATE);
  }
  // help and contact: our address, and how to report an ad. ver: written into the subject, so we know which build it is about
  function renderHelp(box, lang, ver) {
    const d = T[lang] || T.en, add = (tag, text, to) => { const e = document.createElement(tag); e.textContent = text; (to || box).appendChild(e); return e; };
    const mail = subject => { const a = add('a', MAIL, add('p', '')); a.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject); a.dir = 'ltr'; };
    const v = 'Bumpguin' + (ver ? ' ' + ver : '');
    box.textContent = ''; box.lang = T[lang] ? lang : 'en'; box.dir = lang === 'ar' ? 'rtl' : 'ltr';
    add('h1', d.h[0]); add('p', d.h[1]); mail(v);
    add('h2', d.h[2]); add('p', d.h[3]); mail(v + ' - ad report');
    add('h2', d.s[1][0]); add('p', d.s[1][1]);   // where the saved game is kept
    add('small', 'Bumpguin · KSK Gameworks');
  }
  window.PRIVACY = { T, render, title: lang => (T[lang] || T.en).t, renderHelp, helpTitle: lang => (T[lang] || T.en).h[0], hasContact: !!CONTACT };
})();
