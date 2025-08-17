const menubtn = document.getElementById("menu-btn");

const navlinks = document.getElementById("nav-links");

const menubtnicon = document.querySelector("i");

menubtn.addEventListener("click", (e)=>{

    navlinks.classList.toggle("open");

    const isopen= navlinks.classList.contains("open");

    menubtnicon.setAttribute("class",isopen ? "ri-close-large-line" : "ri-menu-2-fill");
});

const swiper = new Swiper(".mySwiper", {

    slidesPerView: 3,

    spaceBetween: 0,

    loop:true,
  });

//   

  const next = document.getElementById("next");

  const prev = document.getElementById("prev");

  const clientcard =Array.from(document.querySelectorAll(".client--card"));

  next.addEventListener("click" , (e) => {
    for (let index=0; index< clientcard.length; index++) {

        if (clientcard[index].classList.contains("active")) {

     const nextindex = (index + 1) % clientcard.length;

     clientcard[index].classList.remove("active");

     clientcard[nextindex].classList.add("active");
     break;


        }
    
    }

  })

  prev.addEventListener("click" , (e) => {
    for (let index=0; index< clientcard.length; index++) {

        if (clientcard[index].classList.contains("active")) {

     const previndex = (index ? index :  clientcard.length) - 1;

     clientcard[index].classList.remove("active");

     clientcard[previndex].classList.add("active");
     break;


        }
    
    }

  })

      const textresponses = {
    "سلام":"سلام خوش امدید به جعبه ی جادویی",
    "کیش":"کیش جزیره ای زیبا و رویایی در جنوب ایران و در خلیج فارس  است که انگار برای ارامش و لذت بردن از طبیعت ساخته شده.جزیره کیش فقط طبیعت نیست . بلکه پر از مراکز خرید و بازار های رنگارنگ است.اگر اهل ورزش و هیجان باشی می توانی به ورزش های ابی مثل جت اسکی ،غواصی و غیره بپردازی.",
    "خورشید":"خورشید امروز خیلی درخشان است",
    "هوش مصنوعی":"ابزاری عالی برای کار های متفاوت و جدید",
    "قشم":"قشم جزیره ای زیبا در جنوب ایران و کنار خلیج فارس است قشم که بخشی از استان هرمزگان شناخته می‌شود، بزرگترین جزیره ایران است که در تنگه هرمز هم جای گرفته است. قشم مساحتی تقریبا ۱۵۰۰ کیلومتر مربعی دارد و نزدیک به ۱۵۰ هزار نفر جمعیت را در خود جای داده است. جزیره قشم دارای سه شهر و ده‌ها بندر مختلف است. نام کهن قشم ابرکاوان است که اشاره به کاوه آهنگر، شخصیت اسطوره‌ای ایرانی دارد. قشم از دوران باستان مخصوصا از دوره ساسانی، یک بندر مهم در تنگه هرمز و جنوب ایران بوده است",
   "شیراز":"شیراز شهر خوش‌رنگ‌ولعاب و اصیل ایران است و سفر به آن تجربه‌ای فراموش‌نشدنی محسوب می‌شود. شیراز، یکی از کلان‌شهرهای ایران و چهارمین شهر پرجمعیت و بزرگ کشور محسوب می‌شود که مرکز استان فارس است. این شهر در جنوب‌غربی کشور و در منطقه کوهستانی زاگرس واقع شده و یکی از مهم‌ترین و قدیمی‌ترین شهرهای کشور است. مساحت شیراز حدود ۱۲۶۸ کیلومتر مربع است و ارتفاع آن از سطح دریا بین ۱۴۸۰ تا ۱۶۷۰ متر محاسبه شده.",
    "همدان":"هِمِدان یکی از شهرهای ایران در منطقهٔ غربی و کوهستانی ایران و مرکز شهرستان و استان همدان است. این شهر در دامنهٔ کوه الوند و در بلندای ۱٬۷۴۱ متری از سطح دریا واقع شده است و از شهرهای سردسیر ایران به‌شمار می‌آید. این شهر با پیشینه‌ای چند هزار ساله، روزگاری پایتخت مادها بود و امروزه نیز با آثار تاریخی بی‌نظیری همچون گنبد علویان، آرامگاه بوعلی‌سینا و گنج‌نامه، گردشگران را به‌سوی خود جذب می‌کند.",
  };

function magicbox(){
    const prompt= document.getElementById("prompt").value.trim();
    const resultdiv = document.getElementById("result");

    if (!prompt){
        alert("لطفا یک کلمهیا جمله وارد کنید");
        return;
    }
    const text = textresponses[prompt];
    if(text) {
        resultdiv.innerHTML = text;
    }
    else{
        resultdiv.innerHTML = "متاسفم پاسخی برای این ورودی نداریم";
    }
}
