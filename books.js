/* ============================================================
   مكتبتي — بيانات المكتبة
   ------------------------------------------------------------
   لإضافة كتاب: ضيف عنصر جديد في آخر مصفوفة books، وحط صوره في
   مجلد art/. مش محتاج تلمس index.html.

   كل كتاب:
     id        معرّف ثابت (حروف إنجليزي صغيرة وشرطات)
     level     prep | l1 | l2
     title     اسم الكتاب
     subtitle  سطر صغير تحت الاسم (ممكن يكون فاضي)
     cover     صورة الغلاف اللي تظهر في المكتبة
     sample    true لو دي عيّنة ناقصة
     sampleNote  الرسالة اللي تظهر جوه القارئ لو الكتاب عيّنة
     pages     مصفوفة الصفحات: { title, html }
               html = صفحة كاملة جوه <div class="page">...</div>
               الصور بتحمّل بالتدريج: اكتب data-src بدل src.
   ============================================================ */

window.LIBRARY = {
  levels: [
    { id: 'prep', name: 'التمهيدي' },
    { id: 'l1',   name: 'المستوى الأول' },
    { id: 'l2',   name: 'المستوى الثاني' }
  ],

  books: [
    {
      id: 'ana-muslima-saghira',
      level: 'prep',
      title: 'أنا مسلمة صغيرة',
      subtitle: 'كيان وتالين',
      cover: 'ams-cover-thumb.webp',
      sample: true,
      sampleNote: 'دي عيّنة: ٣ صفحات من الكتاب. الكتاب الكامل لسه بيتبني، وأول ما يخلص هيتحط هنا مكانها.',
      pages: [
        {
          title: 'الغلاف',
          html:
            '<div class="page cover">' +
              '<img data-src="ams-cover.webp" alt="">' +
              '<div class="cover-shade"></div>' +
              '<div class="cover-title">' +
                '<div class="main">أنا مسلمة صغيرة</div>' +
                '<div class="sub">كيان وتالين</div>' +
              '</div>' +
              '<div class="bubble up tail-r" style="bottom:30mm; left:6mm; max-width:44mm;">يلا نتعلم سوا!</div>' +
              '<div class="cover-name">اسمي: <u></u></div>' +
            '</div>'
        },
        {
          title: 'أحب الصلاة',
          html:
            '<div class="page">' +
              '<div class="tag">أحب الصلاة</div>' +
              '<div class="panels">' +
                '<div class="panel" style="flex:1">' +
                  '<img data-src="ams-p1.webp" alt="" style="object-position:50% 0%">' +
                  '<div class="bubble tail-r" style="top:3mm; right:4mm; max-width:42mm;">أنا كمان أصلي!</div>' +
                '</div>' +
                '<div class="panel" style="flex:1">' +
                  '<img data-src="ams-p2.webp" alt="">' +
                  '<div class="bubble tail-r" style="top:3mm; right:4mm; max-width:30mm;">وأنا؟</div>' +
                  '<div class="bubble up tail-l" style="bottom:3mm; left:4mm; max-width:46mm;">لما تكبري، نصلي سوا</div>' +
                '</div>' +
                '<div class="panel" style="flex:1">' +
                  '<img data-src="ams-p3.webp" alt="">' +
                  '<div class="bubble tail-c" style="top:4mm; left:14mm; max-width:40mm;">يلا نروح نصلي</div>' +
                '</div>' +
              '</div>' +
              '<div class="footer">صفحة ٦</div>' +
            '</div>'
        },
        {
          title: 'أنشطة',
          html:
            '<div class="page">' +
              '<div class="tag">أنشطة <i>العب وتعلم</i></div>' +
              '<div class="panels">' +
                '<div class="panel" style="flex:1">' +
                  '<img data-src="ams-a1.webp" alt="" style="object-position:50% 50%">' +
                  '<div class="step" style="top:3mm; left:3mm;">١ لوّني النجمة</div>' +
                '</div>' +
                '<div class="panel" style="flex:1">' +
                  '<img data-src="ams-a2.webp" alt="" style="object-position:50% 50%">' +
                  '<div class="step" style="top:3mm; left:3mm;">٢ وصّلي النقط</div>' +
                '</div>' +
                '<div class="panel" style="flex:1">' +
                  '<img data-src="ams-a3.webp" alt="" style="object-position:50% 50%">' +
                  '<div class="step" style="top:3mm; left:3mm;">٣ الصقي الستيكرات</div>' +
                '</div>' +
              '</div>' +
              '<div class="footer">صفحة ١٩</div>' +
            '</div>'
        }
      ]
    }
  ]
};
