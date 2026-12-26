export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export type Project = {
  n: string
  category: string
  title: string
  meta: string
  video: string
  images: [string, string, string]
}

export const projects: Project[] = [
  {
    n: '01',
    category: 'ريلز',
    title: 'ريل تسويقي — حل مشكلة سرقة حساب إعلاني',
    meta: '٦٣ ثانية · 720×1280',
    video: 'video/work-1.mp4',
    images: ['work/w1-a.webp', 'work/w1-b.webp', 'work/w1-tall.webp'],
  },
  {
    n: '02',
    category: 'ريلز',
    title: 'ريل — الفلوس الورقية هتختفي؟',
    meta: '٢٨ ثانية · 478×850',
    video: 'video/work-2.mp4',
    images: ['work/w2-a.webp', 'work/w2-b.webp', 'work/w2-tall.webp'],
  },
  {
    n: '03',
    category: 'فيديو تعليمي',
    title: 'حقوق الإنسان: الفساد الإداري',
    meta: '٣٢ ثانية · 1280×720',
    video: 'video/work-3.mp4',
    images: ['work/w3-a.webp', 'work/w3-b.webp', 'work/w3-tall.webp'],
  },
  {
    n: '04',
    category: 'فيديو مراجعة',
    title: 'نظريات العقد الاجتماعي',
    meta: '٤٣ ثانية · 1024×1280',
    video: 'video/work-4.mp4',
    images: ['work/w4-a.webp', 'work/w4-b.webp', 'work/w4-tall.webp'],
  },
]

export const services = [
  {
    n: '01',
    name: 'مونتاج فيديو',
    desc: 'قص وإيقاع، كابشنز متزامنة مع الكلام كلمة بكلمة، وكروت محتوى تخلّي المشاهد يفضل معاك لحد آخر ثانية.',
  },
  {
    n: '02',
    name: 'موشن جرافيك وإفتر إفكتس',
    desc: 'حركة نصوص، انتقالات، وإفكتس محسوبة تخدم الفكرة بدل ما تشتّت عنها، بمقاس مناسب لكل منصة.',
  },
  {
    n: '03',
    name: 'تصميم جرافيك',
    desc: 'كروت وبوسترات وصور سوشيال ميديا بهوية ثابتة، من Photoshop و Canva لحد ملف جاهز للنشر.',
  },
  {
    n: '04',
    name: 'إكسل وتحليل بيانات وتقارير',
    desc: 'لوحات مبيعات ومخزون ومصاريف بمعادلات وتنسيق شرطي ورسوم تتحدّث لوحدها، وتقرير صفحة واحدة يوصّل القرار.',
  },
  {
    n: '05',
    name: 'محتوى سوشيال ميديا',
    desc: 'ريلز وستوري وكابشنز بمقاس كل منصة، من الفكرة والكتابة لحد الفيديو الجاهز للنشر.',
  },
]

export const aboutText =
  'من فويس العميل لحد الفيديو النهائي: بفرّغ الصوت، أكتب النصوص وأقطّعها، وبعمل المونتاج والكابشنز المتزامنة. وبجانب المونتاج، بعمل لوحات إكسل وتقارير تحوّل الأرقام لقرار. طالب في كلية الزراعة جامعة عين شمس، وبتعلّم كل يوم حاجة جديدة.'
