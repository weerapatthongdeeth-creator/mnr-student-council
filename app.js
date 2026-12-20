// ข้อมูลกิจกรรม MNR Star Awards (อ้างอิงกำหนดการจากผังงาน)
const STAR_AWARDS_SCHEDULE = {
  prelim: [
    { time: "15.00 ถึง 15.10 น.", title: "ลงทะเบียนผู้เข้าประกวด", detail: "รายงานตัวและรับหมายเลขประจำตัวก่อนเริ่มการแข่งขัน", tag: "รอบห้องดำ" },
    { time: "15.10 ถึง 15.30 น.", title: "พิธีเปิด โชว์ และแนะนำตัว", detail: "เปิดงานรอบห้องดำพร้อมการแสดงและแนะนำผู้เข้าประกวดทุกคน", tag: "รอบห้องดำ" },
    { time: "15.30 ถึง 16.00 น.", title: "รอบตอบคำถาม", detail: "แสดงทัศนคติและไหวพริบต่อหน้าคณะกรรมการตัดสิน", tag: "รอบห้องดำ" },
    { time: "16.00 ถึง 16.15 น.", title: "โชว์สุดท้าย", detail: "การแสดงปิดท้ายจากผู้เข้าประกวดก่อนรวมคะแนน", tag: "รอบห้องดำ" },
    { time: "16.15 ถึง 16.30 น.", title: "รวมคะแนนและสรุปผล", detail: "คณะกรรมการรวมคะแนนคัดเลือกสู่รอบชิงชนะเลิศ", tag: "รอบห้องดำ" },
  ],
  final: [
    { time: "06.00 ถึง 07.30 น.", title: "ลงทะเบียนและเตรียมความพร้อม", detail: "เช็กชื่อผู้เข้าประกวด ทีมงาน และตรวจสอบอุปกรณ์บนเวที", tag: "รอบ Final" },
    { time: "07.30 ถึง 09.00 น.", title: "พิธีการและรายงานตัว", detail: "พิธีเปิดงานอย่างเป็นทางการและรายงานตัวผู้เข้าประกวดรอบสุดท้าย", tag: "รอบ Final" },
    { time: "09.00 ถึง 10.00 น.", title: "รอบชุดนักเรียน", detail: "การเดินแบบและนำเสนออัตลักษณ์ในชุดนักเรียนโรงเรียนมัธยมนครรังสิต", tag: "รอบ Final" },
    { time: "10.00 ถึง 11.00 น.", title: "แข่งขันสแตนด์เชียร์", detail: "ช่วงเชียร์สร้างสีสันและพลังสามัคคีจากนักเรียนทุกระดับชั้น", tag: "รอบ Final" },
    { time: "11.00 ถึง 12.00 น.", title: "รอบชุด Sport", detail: "เดินแบบและแสดงบุคลิกภาพในชุดกีฬา", tag: "รอบ Final" },
    { time: "14.00 ถึง 14.30 น.", title: "ประกาศผลและมอบรางวัล", detail: "พิธีมอบถ้วยรางวัล สายสะพาย มงกุฎ และเกียรติบัตรแก่ผู้ชนะ", tag: "รอบ Final" },
  ],
};

const NEWS_ITEMS = [
  {
    id: 1,
    category: "ประกาศสำคัญ",
    date: "19 ธ.ค. 2569",
    title: "กำหนดการกิจกรรม MNR Star Awards รอบห้องดำและรอบชิงชนะเลิศ",
    summary: "ตรวจสอบช่วงเวลาลงทะเบียน รอบชุดนักเรียน รอบชุด Sport และการประกาศผลรางวัลได้ครบในหน้านี้",
    body: "สภานักเรียนโรงเรียนมัธยมนครรังสิตแจ้งกำหนดการเบื้องต้นสำหรับกิจกรรม MNR Star Awards\n\nรอบห้องดำจัดขึ้นวันที่ 10 กุมภาพันธ์ 2570 เวลา 15.10 ถึง 16.30 น. และรอบ Final จัดขึ้นวันที่ 12 กุมภาพันธ์ 2570 ตั้งแต่เวลา 06.00 ถึง 14.30 น.\n\nนักเรียนสามารถติดตามรายละเอียดการโหวต Popular Vote ผ่านช่องทางประชาสัมพันธ์ของสภานักเรียนได้เร็ว ๆ นี้",
  },
  {
    id: 2,
    category: "กิจกรรม",
    date: "14 ธ.ค. 2569",
    title: "เปิดรับข้อเสนอไอเดียกิจกรรมจากนักเรียนทุกระดับชั้น",
    summary: "มีโครงการหรือกิจกรรมที่อยากให้เกิดขึ้นในโรงเรียน ส่งรายละเอียดผ่านกล่องรับฟังความคิดเห็นได้ตลอดเวลา",
    body: "สภานักเรียนเปิดรับแนวคิดกิจกรรมสร้างสรรค์จากนักเรียนชั้น ม.1 ถึง ม.6 ทั้งด้านวิชาการ กีฬา ดนตรี และจิตอาสา เพื่อนำเข้าพิจารณาในวาระการประชุมคณะกรรมการสภานักเรียนรอบถัดไป",
  },
  {
    id: 3,
    category: "สวัสดิการ",
    date: "8 ธ.ค. 2569",
    title: "ช่องทางแจ้งซ่อมและเสนอปรับปรุงพื้นที่ส่วนกลางในโรงเรียน",
    summary: "พบจุดชำรุด แสงสว่างไม่เพียงพอ หรืออุปกรณ์ส่วนกลางเสียหาย สามารถแจ้งพร้อมระบุตำแหน่งอาคารได้ทันที",
    body: "ทีมฝ่ายสวัสดิการสภานักเรียนจะรวบรวมรายการแจ้งซ่อมและข้อเสนอแนะด้านสถานที่เพื่อส่งต่อให้ฝ่ายบริหารกิจการนักเรียนตรวจสอบและดำเนินการแก้ไขตามลำดับความเร่งด่วน",
  },
];

// รายชื่อครูที่ปรึกษาสภานักเรียน
const ADVISORS = [
  {
    initials: "ท",
    photo: "assets/members/advisor-01.jpg",
    name: "นายเทอดพงษ์ เพชรจันทึก",
    role: "ครูที่ปรึกษาสภานักเรียน",
    dept: "โรงเรียนมัธยมนครรังสิต",
  },
];

// รายชื่อคณะกรรมการสภานักเรียนจริง 30 คน เรียงตามลำดับและตำแหน่งในชีต 1 ถึง 30
const COMMITTEE = [
  // ประธานและรองประธาน (ลำดับ 1-3)
  { initials: "น", photo: "assets/members/01.jpg", name: "นายธนต เรืองพงษ์สาร", nickname: "นอร์ท", classRoom: "ม.5/1", role: "ประธานนักเรียน", dept: "ประธานและรองประธาน" },
  { initials: "น", photo: "assets/members/02.jpg", name: "นายธนัต เรืองพงษ์สาร", nickname: "นาย", classRoom: "ม.5/4", role: "รองประธานนักเรียนคนที่ 1", dept: "ประธานและรองประธาน" },
  { initials: "ฟ", photo: "assets/members/03.jpg", name: "นางสาวเบญจพร เรืองสว่าง", nickname: "เฟริน", classRoom: "ม.5/1", role: "รองประธานนักเรียนคนที่ 2", dept: "ประธานและรองประธาน" },

  // ฝ่ายวิชาการ (ลำดับ 4-6)
  { initials: "บ", photo: "assets/members/04.jpg", name: "นายศุภกฤต หารคำ", nickname: "โบ๊ท", classRoom: "ม.5/2", role: "หัวหน้าฝ่ายวิชาการ", dept: "ฝ่ายวิชาการ" },
  { initials: "อ", name: "นางสาวณีรภัทร์ แก้วพรหม", nickname: "ออม", classRoom: "ม.5/3", role: "งานวิชาการ", dept: "ฝ่ายวิชาการ" },
  { initials: "น", photo: "assets/members/06.jpg", name: "นางสาวอาริษา สังข์สูงเนิน", nickname: "น้ำ", classRoom: "ม.5/1", role: "งานประเมินผล", dept: "ฝ่ายวิชาการ" },

  // ฝ่ายบริหารกิจการและเลขานุการ (ลำดับ 7, 29-30)
  { initials: "อ", photo: "assets/members/07.jpg", name: "นายวีรภัทร์ ทองดี", nickname: "โอ๊ต", classRoom: "ม.5/1", role: "หัวหน้าฝ่ายบริหารกิจการ", dept: "ฝ่ายบริหารกิจการและเลขานุการ" },

  // ฝ่ายสารวัตรนักเรียน (ลำดับ 8-11)
  { initials: "อ", photo: "assets/members/08.jpg", name: "นายนนทิวรรธน์ พงษ์พานิช", nickname: "อั้ม", classRoom: "ม.5/4", role: "หัวหน้าสารวัตรนักเรียน", dept: "ฝ่ายสารวัตรนักเรียน" },
  { initials: "บ", photo: "assets/members/09.jpg", name: "นายฐิติพงศ์ พิมพ์เงิน", nickname: "บาส", classRoom: "ม.5/1", role: "สารวัตรนักเรียน", dept: "ฝ่ายสารวัตรนักเรียน" },
  { initials: "ต", photo: "assets/members/10.jpg", name: "นายภควัต พูลสวัสดิ์", nickname: "โต้", classRoom: "ม.5/1", role: "สารวัตรนักเรียน", dept: "ฝ่ายสารวัตรนักเรียน" },
  { initials: "ป", photo: "assets/members/11.jpg", name: "นายณัฐวุฒิ นาคสนธิ์", nickname: "เปา", classRoom: "ม.5/4", role: "สารวัตรนักเรียน", dept: "ฝ่ายสารวัตรนักเรียน" },

  // ฝ่ายนันทนาการและกีฬา (ลำดับ 12-15)
  { initials: "ป", photo: "assets/members/12.jpg", name: "นางสาวอริศรา สวัสดิภาพ", nickname: "ปอย", classRoom: "ม.5/1", role: "หัวหน้านันทนาการและกีฬา", dept: "ฝ่ายนันทนาการและกีฬา" },
  { initials: "ห", photo: "assets/members/13.jpg", name: "นางสาวศดานันท์ กรองทอง", nickname: "ไหม", classRoom: "ม.5/4", role: "นันทนาการและกีฬา", dept: "ฝ่ายนันทนาการและกีฬา" },
  { initials: "อ", name: "นางสาวนภัส อนันทสุข", nickname: "แอร์", classRoom: "ม.5/3", role: "นันทนาการและกีฬา", dept: "ฝ่ายนันทนาการและกีฬา" },
  { initials: "พ", name: "นางสาวเพ็ญประภา คูณแก้ว", nickname: "พลอย", classRoom: "ม.5/3", role: "นันทนาการและกีฬา", dept: "ฝ่ายนันทนาการและกีฬา" },

  // ฝ่ายบริหารงบประมาณ (ลำดับ 16-18)
  { initials: "ก", photo: "assets/members/16.jpg", name: "นางสาววีรินทร์ หากระสังข์", nickname: "กวาง", classRoom: "ม.5/1", role: "หัวหน้าบริหารงบประมาณ", dept: "ฝ่ายบริหารงบประมาณ" },
  { initials: "ต", photo: "assets/members/17.jpg", name: "นางสาวปัทมาพร อุ่นปวง", nickname: "ตูน", classRoom: "ม.5/1", role: "งานงบประมาณ (เหรัญญิก)", dept: "ฝ่ายบริหารงบประมาณ" },
  { initials: "ต", photo: "assets/members/18.jpg", name: "นายวงศกร สอนเฒ่า", nickname: "เติ้ล", classRoom: "ม.5/4", role: "งานพัสดุครุภัณฑ์", dept: "ฝ่ายบริหารงบประมาณ" },

  // ฝ่ายบริหารงานทั่วไป (ลำดับ 19-28)
  { initials: "ห", photo: "assets/members/19.jpg", name: "นางสาวกฤษติยาภรณ์ วันดี", nickname: "หยก", classRoom: "ม.5/1", role: "หัวหน้าฝ่ายบริหารงานทั่วไป", dept: "ฝ่ายบริหารงานทั่วไป" },
  { initials: "ข", photo: "assets/members/20.jpg", name: "นางสาวทิพนภา ดาวแก้ว", nickname: "ข้าว", classRoom: "ม.5/4", role: "ประชาสัมพันธ์", dept: "ฝ่ายบริหารงานทั่วไป" },
  { initials: "บ", photo: "assets/members/21.jpg", name: "นางสาวลภัสรดา แก่นไทยศรีตระกูล", nickname: "โบว์", classRoom: "ม.5/1", role: "ประชาสัมพันธ์", dept: "ฝ่ายบริหารงานทั่วไป" },
  { initials: "ก", photo: "assets/members/22.jpg", name: "นายธนชัย สืบศรี", nickname: "เก้อ", classRoom: "ม.5/1", role: "ปฏิคม", dept: "ฝ่ายบริหารงานทั่วไป" },
  { initials: "จ", name: "นางสาวพิชามญชุ์ คชะ", nickname: "เจล", classRoom: "ม.5/3", role: "ปฏิคม", dept: "ฝ่ายบริหารงานทั่วไป" },
  { initials: "บ", photo: "assets/members/24.jpg", name: "นายชยางกูร บรรดาสิทธิ์", nickname: "เบส", classRoom: "ม.5/1", role: "อาคารสถานที่และสิ่งแวดล้อม", dept: "ฝ่ายบริหารงานทั่วไป" },
  { initials: "บ", photo: "assets/members/25.jpg", name: "นายปภังกร ศรีบัวเหม", nickname: "ไบร์ท", classRoom: "ม.5/1", role: "อาคารสถานที่และสิ่งแวดล้อม", dept: "ฝ่ายบริหารงานทั่วไป" },
  { initials: "ป", photo: "assets/members/26.jpg", name: "นายธนภัทร จันทร์เล็ก", nickname: "ปอน", classRoom: "ม.5/2", role: "โสตทัศนูปกรณ์", dept: "ฝ่ายบริหารงานทั่วไป" },
  { initials: "ม", photo: "assets/members/27.jpg", name: "นายวราวุธ อิ่มเอิบ", nickname: "เมียร์", classRoom: "ม.5/1", role: "โสตทัศนูปกรณ์", dept: "ฝ่ายบริหารงานทั่วไป" },
  { initials: "ซ", photo: "assets/members/28.jpg", name: "นายธนวัสตร์ พงษ์ศิริปรีดา", nickname: "ซูกัส", classRoom: "ม.5/4", role: "โสตทัศนูปกรณ์", dept: "ฝ่ายบริหารงานทั่วไป" },

  // ฝ่ายบริหารกิจการและเลขานุการ (ลำดับ 29-30)
  { initials: "ส", photo: "assets/members/29.jpg", name: "นายสุกฤษฎิ์ แดงเจริญ", nickname: "สกาย", classRoom: "ม.5/1", role: "เลขานุการ", dept: "ฝ่ายบริหารกิจการและเลขานุการ" },
  { initials: "ต", photo: "assets/members/30.jpg", name: "นางสาวมานิตา ฮวบศรี", nickname: "แตงโม", classRoom: "ม.5/1", role: "ผู้ช่วยเลขานุการ", dept: "ฝ่ายบริหารกิจการและเลขานุการ" },
];

const FAQ_ITEMS = [
  {
    q: "ส่งข้อเสนอแนะแบบไม่ระบุตัวตนปลอดภัยจริงไหม",
    a: "เมื่อเลือกส่งแบบไม่ระบุตัวตน ระบบจะไม่ขอชื่อ ห้อง หรือข้อมูลติดต่อกลับของคุณ คณะกรรมการจะเห็นเฉพาะหมวดหมู่และเนื้อหาเรื่องที่ส่งเข้ามาเท่านั้น",
  },
  {
    q: "หลังส่งเรื่องแล้ว สภานักเรียนใช้เวลาพิจารณากี่วัน",
    a: "คณะกรรมการจะรวบรวมเรื่องเข้าวาระการประชุมประจำสัปดาห์ หากเป็นเรื่องเร่งด่วนด้านความปลอดภัยหรือสถานที่ชำรุดจะประสานงานกับครูที่ปรึกษาทันที",
  },
  {
    q: "สามารถติดตามความคืบหน้าของเรื่องที่ส่งได้อย่างไร",
    a: "หลังส่งฟอร์มสำเร็จคุณจะได้รับรหัสติดตามเรื่อง เช่น MNR 2569 001 สามารถนำรหัสนี้มาสอบถามความคืบหน้าได้ที่ห้องสภานักเรียนหรือติดตามจากประกาศสรุปผล",
  },
  {
    q: "ข้อมูลที่ส่งผ่านหน้าเว็บนี้ถูกเก็บไว้ที่ไหน",
    a: "เวอร์ชันต้นแบบนี้บันทึกประวัติการส่งไว้ในเบราว์เซอร์เครื่องของคุณเพื่อให้ทดสอบระบบได้ทันที และสามารถเชื่อมต่อกับ Google Sheets หรือฐานข้อมูลของโรงเรียนเพิ่มเติมได้",
  },
  {
    q: "นักเรียนทุกระดับชั้นสามารถเข้าร่วมกิจกรรม MNR Star Awards ได้ไหม",
    a: "นักเรียนทุกระดับชั้นสามารถติดตามเกณฑ์การสมัคร ตารางซ้อมเดิน และรายละเอียดการร่วมโหวต Popular Vote ได้จากประกาศของฝ่ายประชาสัมพันธ์สภานักเรียน",
  },
  {
    q: "หากต้องการติดต่อสภานักเรียนโดยตรงต้องทำอย่างไร",
    a: "สามารถติดต่อผ่านตัวแทนห้องเรียน หัวหน้าฝ่ายงานที่เกี่ยวข้อง หรือส่งเรื่องผ่านแบบฟอร์มด้านบนพร้อมระบุช่องทางติดต่อกลับได้เลย",
  },
];

const LEGAL_COPY = {
  privacy: {
    badge: "ความเป็นส่วนตัว",
    title: "นโยบายความเป็นส่วนตัวของกล่องรับเรื่อง",
    body: "สภานักเรียนเก็บเฉพาะข้อมูลที่คุณเลือกกรอกเพื่อใช้ประกอบการพิจารณาและแก้ไขปัญหาภายในโรงเรียนเท่านั้น หากคุณเลือกส่งแบบไม่ระบุตัวตน จะไม่มีการบันทึกชื่อหรือช่องทางติดต่อกลับ และข้อมูลจะไม่ถูกเผยแพร่ต่อสาธารณะในลักษณะที่ระบุตัวผู้แจ้งได้",
  },
  terms: {
    badge: "แนวทางการใช้งาน",
    title: "มารยาทและแนวทางการส่งข้อเสนอแนะ",
    body: "ขอความร่วมมือนักเรียนใช้ถ้อยคำสุภาพ ระบุสถานที่หรือรายละเอียดอย่างชัดเจนตามข้อเท็จจริง และงดการพาดพิงหรือกล่าวหาบุคคลอื่นโดยไม่มีมูล เพื่อให้สภานักเรียนสามารถนำข้อเสนอไปประสานงานต่อได้อย่างมีประสิทธิภาพ",
  },
};

const STORAGE_KEY = "mnr_council_feedback_v2";
const FEEDBACK_ENDPOINT = "";
const IG_URL = "https://www.instagram.com/studentcouncil_mnr/";
const FB_URL = "https://www.facebook.com/p/%E0%B8%84%E0%B8%93%E0%B8%B0%E0%B8%81%E0%B8%A3%E0%B8%A3%E0%B8%A1%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%A0%E0%B8%B2%E0%B8%99%E0%B8%B1%E0%B8%81%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99-Mattayomnakhonrangsit-school-100039844001466/";

// Shared Editorial Footer + Detail Modal rendered once for all 5 pages
const sharedFooterHost = document.getElementById("sharedFooter");
if (sharedFooterHost) {
  const topHref = sharedFooterHost.dataset.top || "#top";
  sharedFooterHost.innerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="index.html" class="brand">
            <img src="assets/council-logo.jpg" alt="ตราสภานักเรียน โรงเรียนมัธยมนครรังสิต" class="brand-logo" width="40" height="40" />
            <span class="brand-text">
              <span class="brand-name">สภานักเรียน โรงเรียนมัธยมนครรังสิต</span>
              <span class="brand-sub">สีแสด – สีดำ · ปีการศึกษา 2569</span>
            </span>
          </a>
          <p class="footer-desc">
            สีแสดหมายถึงแสงสว่างแห่งความรู้ สีดำหมายถึงความหนักแน่น เข้มแข็ง อดทน และเสียสละเพื่อสังคม
          </p>
        </div>
        <div>
          <h3 class="footer-heading">หน้าทั้งหมด</h3>
          <ul class="footer-links">
            <li><a href="index.html">หน้าแรก</a></li>
            <li><a href="events.html">กิจกรรม MNR Star Awards</a></li>
            <li><a href="news.html">ประกาศและข่าวสาร</a></li>
            <li><a href="committee.html">คณะกรรมการสภานักเรียน (30 คน)</a></li>
            <li><a href="feedback.html">แจ้งเรื่อง &amp; คำถามพบบ่อย</a></li>
          </ul>
        </div>
        <div>
          <h3 class="footer-heading">ช่องทางและนโยบาย</h3>
          <ul class="footer-links">
            <li><a href="${IG_URL}" target="_blank" rel="noopener noreferrer">Instagram: @studentcouncil_mnr</a></li>
            <li><a href="${FB_URL}" target="_blank" rel="noopener noreferrer">Facebook สภานักเรียน ม.น.ร.</a></li>
            <li><a href="https://www.mnr.ac.th/mainpage" target="_blank" rel="noopener noreferrer">เว็บไซต์โรงเรียนมัธยมนครรังสิต</a></li>
            <li><button type="button" class="footer-text-btn" data-legal="privacy">นโยบายความเป็นส่วนตัวของกล่องรับเรื่อง</button></li>
            <li><button type="button" class="footer-text-btn" data-legal="terms">แนวทางการใช้งานและมารยาทการเสนอความเห็น</button></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>สภานักเรียน โรงเรียนมัธยมนครรังสิต (MNR Student Council)</span>
        <a href="${topHref}" class="back-top">กลับขึ้นด้านบน ↑</a>
      </div>
    </div>
  </footer>
  <div class="modal-backdrop" id="detailModal" hidden>
    <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div class="modal-top">
        <span class="modal-badge" id="modalBadge"></span>
        <button type="button" class="modal-close" id="modalClose" aria-label="ปิดหน้าต่าง">ปิด</button>
      </div>
      <h3 class="modal-title" id="modalTitle"></h3>
      <p class="modal-date" id="modalDate"></p>
      <p class="modal-body" id="modalBody"></p>
    </div>
  </div>`;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
function setMenuOpen(open) {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.classList.toggle("open", open);
  mobileMenu.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  mobileMenu.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    setMenuOpen(!mobileMenu.classList.contains("open"));
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });
}

// Scroll reveals via IntersectionObserver (once only)
const revealElements = document.querySelectorAll(".reveal");
if (revealElements.length) {
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((el) => revealObserver.observe(el));
}

// Modal handling (shared across all pages)
const detailModal = document.getElementById("detailModal");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function openModal({ badge, title, date, body }) {
  if (!detailModal) return;
  modalBadge.textContent = badge;
  modalTitle.textContent = title;
  modalDate.textContent = date || "";
  modalDate.hidden = !date;
  modalBody.textContent = body;
  detailModal.hidden = false;
}

function closeModal() {
  if (!detailModal) return;
  detailModal.hidden = true;
}

if (modalClose && detailModal) {
  modalClose.addEventListener("click", closeModal);
  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) closeModal();
  });
}

document.querySelectorAll("[data-legal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = LEGAL_COPY[btn.dataset.legal];
    if (content) openModal(content);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (detailModal && !detailModal.hidden) closeModal();
    if (mobileMenu && mobileMenu.classList.contains("open")) setMenuOpen(false);
  }
});

// Star Awards Timeline (events.html)
const timelineList = document.getElementById("timelineList");
const roundFilters = document.getElementById("roundFilters");
if (timelineList) {
  const renderTimeline = (roundKey) => {
    const rows = STAR_AWARDS_SCHEDULE[roundKey] || [];
    timelineList.innerHTML = rows
      .map(
        (item) => `
        <div class="timeline-row">
          <span class="mono timeline-time">${item.time}</span>
          <div>
            <h3 class="timeline-title">${item.title}</h3>
            <p class="timeline-detail">${item.detail}</p>
          </div>
          <span class="pill-cat">${item.tag}</span>
        </div>
      `
      )
      .join("");
  };

  renderTimeline("prelim");

  if (roundFilters) {
    roundFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      roundFilters.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderTimeline(btn.dataset.round);
    });
  }
}

// Helper: Graphic cover theme by category (drop-in ready for real photos later)
function getNewsCoverClass(category) {
  if (category === "ประกาศสำคัญ") return "cover-dark";
  if (category === "กิจกรรม") return "cover-orange";
  return "cover-warm";
}

function renderMemberCard(m, isAdvisor = false) {
  const media = m.photo
    ? `<img src="${m.photo}" alt="${escapeHtml(m.name)}" class="avatar-photo" width="280" height="350" loading="lazy" />`
    : `<div class="avatar-placeholder" aria-hidden="true"><span class="avatar-initial">${m.initials}</span></div>`;
  const badgeClass = isAdvisor ? "member-dept-pill advisor-pill" : "member-dept-pill";
  const badgeText = isAdvisor ? "ครูที่ปรึกษา" : m.dept;
  const metaText = isAdvisor ? m.dept : `ชื่อเล่น ${m.nickname} · ${m.classRoom}`;

  return `
    <article class="member-card">
      <div class="member-media">${media}</div>
      <div class="member-body">
        <span class="${badgeClass}">${badgeText}</span>
        <h3 class="member-name">${m.name}</h3>
        <span class="member-role">${m.role}</span>
        <span class="member-meta">${metaText}</span>
      </div>
    </article>
  `;
}

// News (index.html with data-layout="editorial" and news.html with search + filter)
const newsGrid = document.getElementById("newsGrid");
const newsFilters = document.getElementById("newsFilters");
const newsSearch = document.getElementById("newsSearch");
if (newsGrid) {
  let activeNewsFilter = "all";
  let newsQuery = "";
  const limit = Number(newsGrid.dataset.limit || 0);
  const isEditorial = newsGrid.dataset.layout === "editorial";

  const renderNews = () => {
    let items = NEWS_ITEMS.filter((n) => {
      const matchCat = activeNewsFilter === "all" || n.category === activeNewsFilter;
      const q = newsQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
    if (limit > 0) items = items.slice(0, limit);

    if (!items.length) {
      newsGrid.innerHTML = `<div class="empty-state">ไม่พบข่าวสารที่ตรงกับคำค้นหา</div>`;
      return;
    }

    if (isEditorial) {
      const [lead, ...rest] = items;
      const sideHtml = rest
        .map(
          (item) => `
          <article class="news-side-card">
            <div class="editorial-cover ${getNewsCoverClass(item.category)}" aria-hidden="true">
              <img src="assets/council-logo.jpg" alt="" class="cover-mark" width="34" height="34" />
              <span class="cover-big-title">${item.category}</span>
            </div>
            <div class="news-side-body">
              <div class="news-meta">
                <span class="pill-cat">${item.category}</span>
                <span class="news-date">${item.date}</span>
              </div>
              <h3 class="news-side-title">${item.title}</h3>
              <p class="news-summary">${item.summary}</p>
              <button type="button" class="text-action" data-news-id="${item.id}">
                อ่านรายละเอียด ↗
              </button>
            </div>
          </article>
        `
        )
        .join("");

      newsGrid.innerHTML = `
        <article class="news-featured-card">
          <div class="editorial-cover ${getNewsCoverClass(lead.category)}" aria-hidden="true">
            <img src="assets/council-logo.jpg" alt="" class="cover-mark" width="34" height="34" />
            <span class="cover-big-title">${lead.category} · สภานักเรียน ม.น.ร.</span>
          </div>
          <div class="news-featured-body">
            <div class="news-meta">
              <span class="pill-cat">${lead.category}</span>
              <span class="news-date">${lead.date}</span>
            </div>
            <h3 class="news-featured-title">${lead.title}</h3>
            <p class="news-summary">${lead.summary}</p>
            <div class="news-featured-footer">
              <span>ฝ่ายบริหารสภานักเรียน</span>
              <button type="button" class="text-action" data-news-id="${lead.id}">
                อ่านรายละเอียด ↗
              </button>
            </div>
          </div>
        </article>
        <div class="news-side-stack">${sideHtml}</div>
      `;
      return;
    }

    newsGrid.innerHTML = items
      .map(
        (item) => `
        <article class="news-card">
          <div class="editorial-cover ${getNewsCoverClass(item.category)}" aria-hidden="true">
            <img src="assets/council-logo.jpg" alt="" class="cover-mark" width="34" height="34" />
            <span class="cover-tag">สภานักเรียน ม.น.ร.</span>
          </div>
          <div class="news-card-body">
            <div class="news-meta">
              <span class="pill-cat">${item.category}</span>
              <span class="news-date">${item.date}</span>
            </div>
            <h3 class="news-card-title">${item.title}</h3>
            <p class="news-summary">${item.summary}</p>
            <button type="button" class="text-action" data-news-id="${item.id}">
              อ่านรายละเอียดทั้งหมด →
            </button>
          </div>
        </article>
      `
      )
      .join("");
  };

  renderNews();

  newsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-news-id]");
    if (!btn) return;
    const item = NEWS_ITEMS.find((n) => n.id === Number(btn.dataset.newsId));
    if (item) openModal({ badge: item.category, title: item.title, date: item.date, body: item.body });
  });

  if (newsFilters) {
    newsFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      newsFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeNewsFilter = btn.dataset.filter;
      renderNews();
    });
  }

  if (newsSearch) {
    newsSearch.addEventListener("input", (e) => {
      newsQuery = e.target.value;
      renderNews();
    });
  }
}

// Homepage Committee Preview (switch between 3 President/Vice-President leaders and Advisor teachers)
const committeePreview = document.getElementById("committeePreview");
const homeCommitteeTabs = document.getElementById("homeCommitteeTabs");
if (committeePreview) {
  const FEATURED_ROLES = [
    "ประธานนักเรียน",
    "รองประธานนักเรียนคนที่ 1",
    "รองประธานนักเรียนคนที่ 2",
  ];
  const featuredLeaders = FEATURED_ROLES
    .map((role) => COMMITTEE.find((m) => m.role === role))
    .filter(Boolean);

  const renderHomePreview = (view) => {
    if (view === "advisors") {
      committeePreview.innerHTML = ADVISORS.map((a) => renderMemberCard(a, true)).join("");
    } else {
      committeePreview.innerHTML = featuredLeaders.map((m) => renderMemberCard(m, false)).join("");
    }
  };

  renderHomePreview("leaders");

  if (homeCommitteeTabs) {
    homeCommitteeTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      homeCommitteeTabs.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderHomePreview(btn.dataset.view);
    });
  }
}

// Committee (committee.html with 7 department tabs + search)
const committeeGrid = document.getElementById("committeeGrid");
const committeeFilters = document.getElementById("committeeFilters");
const committeeSearch = document.getElementById("committeeSearch");
if (committeeGrid) {
  let activeDept = "all";
  let memberQuery = "";

  const renderCommittee = () => {
    const q = memberQuery.trim().toLowerCase();
    let html = "";

    if (q) {
      const advisorHits = ADVISORS.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.role.toLowerCase().includes(q) ||
          a.dept.toLowerCase().includes(q) ||
          "ครูที่ปรึกษา".includes(q)
      );
      const studentHits = COMMITTEE.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.nickname.toLowerCase().includes(q) ||
          m.classRoom.toLowerCase().includes(q) ||
          m.role.toLowerCase().includes(q) ||
          m.dept.toLowerCase().includes(q)
      );
      html =
        advisorHits.map((a) => renderMemberCard(a, true)).join("") +
        studentHits.map((m) => renderMemberCard(m, false)).join("");
    } else if (activeDept === "ครูที่ปรึกษา") {
      html = ADVISORS.map((a) => renderMemberCard(a, true)).join("");
    } else {
      const list = COMMITTEE.filter((m) => activeDept === "all" || m.dept === activeDept);
      html = list.map((m) => renderMemberCard(m, false)).join("");
    }

    if (!html) {
      committeeGrid.innerHTML = `<div class="empty-state">ไม่พบรายชื่อที่ตรงกับคำค้นหา</div>`;
      return;
    }

    committeeGrid.innerHTML = html;
  };

  renderCommittee();

  if (committeeFilters) {
    committeeFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      committeeFilters.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeDept = btn.dataset.dept;
      memberQuery = "";
      if (committeeSearch) committeeSearch.value = "";
      renderCommittee();
    });
  }

  if (committeeSearch) {
    committeeSearch.addEventListener("input", (e) => {
      memberQuery = e.target.value;
      renderCommittee();
    });
  }
}

// FAQ (feedback.html)
const faqList = document.getElementById("faqList");
if (faqList) {
  faqList.innerHTML = FAQ_ITEMS.map(
    (item, idx) => `
    <div class="faq-item">
      <button type="button" class="faq-trigger" aria-expanded="false" data-faq="${idx}">
        <span>${item.q}</span>
        <svg class="faq-icon" width="20" height="20" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
          <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/>
        </svg>
      </button>
      <div class="faq-answer" hidden>${item.a}</div>
    </div>
  `
  ).join("");

  faqList.addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-trigger");
    if (!btn) return;
    const item = btn.closest(".faq-item");
    const answer = item.querySelector(".faq-answer");
    const willOpen = !item.classList.contains("open");
    item.classList.toggle("open", willOpen);
    btn.setAttribute("aria-expanded", String(willOpen));
    answer.hidden = !willOpen;
  });
}

// Feedback Form (feedback.html)
const feedbackForm = document.getElementById("feedbackForm");
if (feedbackForm) {
  const anonymousCheckbox = document.getElementById("anonymous");
  const contactGroup = document.getElementById("contactGroup");
  const formStatus = document.getElementById("formStatus");
  const recentCount = document.getElementById("recentCount");
  const recentContent = document.getElementById("recentContent");

  anonymousCheckbox.addEventListener("change", () => {
    contactGroup.hidden = anonymousCheckbox.checked;
  });

  const loadSubmissions = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  };

  const renderSubmissions = () => {
    const list = loadSubmissions();
    recentCount.textContent = `${list.length} รายการ`;
    if (!list.length) {
      recentContent.innerHTML = `
        <div class="empty-state">
          ยังไม่มีรายการที่คุณส่งไว้ในเครื่องนี้ กรอกแบบฟอร์มด้านข้างเพื่อรับรหัสติดตามเรื่องแรกของคุณ
        </div>
      `;
      return;
    }

    recentContent.innerHTML = `
      <ul class="recent-list">
        ${list
          .slice(0, 4)
          .map(
            (item) => `
            <li>
              <span>${escapeHtml(item.subject)}</span>
              <span class="mono ticket-code">${item.ticket}</span>
            </li>
          `
          )
          .join("")}
      </ul>
    `;
  };

  const setFieldError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    input.classList.toggle("invalid", Boolean(message));
    err.textContent = message;
  };

  renderSubmissions();

  feedbackForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    formStatus.hidden = true;

    const category = document.getElementById("category").value;
    const grade = document.getElementById("grade").value;
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const isAnon = anonymousCheckbox.checked;
    const contact = document.getElementById("contact").value.trim();

    let valid = true;
    if (!category) {
      setFieldError("category", "categoryError", "กรุณาเลือกประเภทเรื่องก่อนส่ง");
      valid = false;
    } else {
      setFieldError("category", "categoryError", "");
    }

    if (subject.length < 4) {
      setFieldError("subject", "subjectError", "กรุณากรอกหัวข้อเรื่องอย่างน้อย 4 ตัวอักษร");
      valid = false;
    } else {
      setFieldError("subject", "subjectError", "");
    }

    if (message.length < 10) {
      setFieldError("message", "messageError", "กรุณากรอกรายละเอียดอย่างน้อย 10 ตัวอักษรเพื่อให้ทีมงานตรวจสอบได้");
      valid = false;
    } else {
      setFieldError("message", "messageError", "");
    }

    if (!valid) return;

    const submitBtn = feedbackForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : "";
    const payload = {
      category,
      grade,
      subject,
      message,
      contact: isAnon ? "ไม่ระบุตัวตน" : contact || "ไม่ระบุ",
      createdAt: new Date().toISOString(),
    };

    const list = loadSubmissions();
    let ticket = `MNR 2569 ${String(list.length + 1).padStart(3, "0")}`;
    let sentRemote = false;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "กำลังส่งเรื่อง...";
    }

    try {
      if (FEEDBACK_ENDPOINT) {
        const res = await fetch(FEEDBACK_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("ส่งไม่สำเร็จ");
        const result = await res.json().catch(() => ({}));
        if (result && result.ok === false) throw new Error(result.error || "ส่งไม่สำเร็จ");
        if (result && result.ticket) ticket = result.ticket;
        sentRemote = true;
      }

      list.unshift({ ...payload, ticket });
      let savedLocal = true;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      } catch {
        savedLocal = false;
      }

      feedbackForm.reset();
      anonymousCheckbox.checked = true;
      contactGroup.hidden = true;
      renderSubmissions();

      if (sentRemote) {
        formStatus.textContent = `ส่งเรื่องถึงสภานักเรียนเรียบร้อยแล้ว รหัสติดตามของคุณคือ ${ticket}`;
      } else if (savedLocal) {
        formStatus.textContent = `บันทึกในเครื่องแล้ว (โหมดทดสอบ ยังไม่ได้เชื่อม Google Sheets) รหัสอ้างอิง ${ticket}`;
      } else {
        formStatus.textContent = "เบราว์เซอร์นี้ไม่อนุญาตให้บันทึกประวัติในเครื่อง กรุณาลองใหม่อีกครั้งเมื่อเชื่อมระบบหลังบ้านแล้ว";
      }
      formStatus.hidden = false;
    } catch {
      formStatus.textContent = "ส่งเรื่องไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองกดส่งอีกครั้ง";
      formStatus.hidden = false;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  });
}
