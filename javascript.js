
const courseDetails = [
{
 title: "Basic Tajweed Class – Elders & Adults",
 tamil: "அடிப்படை தஜ்வீத் வகுப்பு – பெரியவர்கள்",
 description: "Learn Arabic pronunciation, Makharij, Sifaat and basic Tajweed rules. Improve your Quran recitation through guided practice.",
 tamilDescription: "அரபு எழுத்துக்களின் மக்ரஜ், ஸிஃபாத் மற்றும் அடிப்படை தஜ்வீத் விதிகளைக் கற்றுக்கொள்ளுங்கள். ஆசிரியர் வழிகாட்டுதலுடன் குர்ஆன் ஓதுதலை மேம்படுத்துங்கள்.",
 duration: "Contact Academy",
 tamilDuration: "அகாடமியைத் தொடர்புகொள்ளவும்"
},
{
 title: "Junior Ulama Class",
 tamil: "ஜூனியர் உலமா வகுப்பு",
 description: "A structured program to develop Islamic knowledge and understanding of Islamic teachings.",
 tamilDescription: "இஸ்லாமிய அறிவையும் மார்க்க போதனைகளையும் புரிந்துகொள்ள உதவும் கட்டமைக்கப்பட்ட பாடநெறி.",
 duration: "Contact Academy",
 tamilDuration: "அகாடமியைத் தொடர்புகொள்ளவும்"
},
{
 title: "One-Year Muaalima Course",
 tamil: "ஒரு வருட முஅல்லிமா பாடநெறி",
 description: "A one-year Islamic education program for aspiring female teachers.",
 tamilDescription: "இஸ்லாமிய ஆசிரியைகளாக விரும்பும் பெண்களுக்கான ஒரு வருடக் கல்விப் பயிற்சி.",
 duration: "1 Year",
 tamilDuration: "1 வருடம்"
},
{
 title: "Hifzul Quran Halqa",
 tamil: "ஹிஃப்ழுல் குர்ஆன் ஹல்கா",
 description: "Quran memorization program covering the 30th Juz and Full Quran.",
 tamilDescription: "30-வது ஜுஸ் மற்றும் முழு குர்ஆன் மனனம் செய்வதற்கான பாடநெறி.",
 duration: "Contact Academy",
 tamilDuration: "அகாடமியைத் தொடர்புகொள்ளவும்"
},
{
 title: "Diploma in Muslimah Family Life & Tarbiyah",
 tamil: "முஸ்லிம் பெண்களின் குடும்ப வாழ்க்கை மற்றும் தர்பியா",
 description: "Learn Islamic family values, responsibilities and Tarbiyah.",
 tamilDescription: "இஸ்லாமிய குடும்ப விழுமியங்கள், பொறுப்புகள் மற்றும் தர்பியா பற்றிக் கற்றுக்கொள்ளுங்கள்.",
 duration: "6 Months",
 tamilDuration: "6 மாதங்கள்"
},
{
 title: "Tafseer Course",
 tamil: "தஃப்ஸீர் பாடநெறி",
 description: "Understand the meanings and explanations of the Holy Quran.",
 tamilDescription: "திருக்குர்ஆனின் பொருள் மற்றும் விளக்கங்களைக் கற்றுக்கொள்ளுங்கள்.",
 duration: "1 Year",
 tamilDuration: "1 வருடம்"
},
{
 title: "Diploma in Ilm-ut-Tajweed & Tilawah Correction",
 tamil: "இல்முத் தஜ்வீத் மற்றும் திலாவத் திருத்தம்",
 description: "Study Tajweed deeply and improve Quran recitation through correction and practice.",
 tamilDescription: "தஜ்வீத் அறிவை ஆழமாகக் கற்று, திருத்தம் மற்றும் பயிற்சி மூலம் குர்ஆன் ஓதுதலை மேம்படுத்துங்கள்.",
 duration: "1 Year",
 tamilDuration: "1 வருடம்"
},
{
 title: "Special Ramadhan Classes",
 tamil: "சிறப்பு ரமலான் வகுப்புகள்",
 description: "Special Islamic learning sessions during the blessed month of Ramadhan.",
 tamilDescription: "புனித ரமலான் மாதத்தில் சிறப்பு இஸ்லாமியக் கல்வி வகுப்புகள்.",
 duration: "1 Month",
 tamilDuration: "1 மாதம்"
}
];

function showCourse(index) {
 const course = courseDetails[index];

 if (!course) return;

 const tamil = language === "ta";

 document.getElementById("courseTitle").textContent =
   tamil ? course.tamil : course.title;

 document.getElementById("courseDescription").textContent =
   tamil ? course.tamilDescription : course.description;

 document.getElementById("courseDuration").textContent =
   (tamil ? "கால அளவு: " : "Duration: ") +
   (tamil ? course.tamilDuration : course.duration);

 document.getElementById("courseAudience").textContent =
   tamil
   ? "குழந்தைகள், பெரியவர்கள் மற்றும் மூத்தவர்களுக்கான வகுப்புகள் பற்றிய விவரங்களை அகாடமியிடம் விசாரிக்கவும்."
   : "Contact the academy for age-group eligibility and available batches.";

 document.getElementById("courseMode").textContent =
   tamil
   ? "வகுப்பு முறை: ஆன்லைன் மற்றும் நேரடி வகுப்புகள் பற்றிய விவரங்களுக்கு தொடர்புகொள்ளவும்."
   : "Class Mode: Contact the academy for online and offline availability.";

 document.getElementById("coursePopup").style.display = "flex";
}

function closeCourse() {
 document.getElementById("coursePopup").style.display = "none";
}
