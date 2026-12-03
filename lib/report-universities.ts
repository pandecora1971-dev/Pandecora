// Source: UGC Bangladesh university directory (3 December 2026).
// https://www.ugc.gov.bd/universities/public-universities
// https://www.ugc.gov.bd/universities/private-universities
export const PUBLIC_UNIVERSITIES = [
  "University of Dhaka",
  "University of Rajshahi",
  "Bangladesh Agricultural University",
  "Bangladesh University of Engineering & Technology",
  "University of Chittagong",
  "Jahangirnagar University",
  "Islamic University, Bangladesh",
  "Shahjalal University of Science & Technology",
  "Khulna University",
  "National University",
  "Bangladesh Open University",
  "Bangladesh Medical University",
  "Gazipur Agricultural University",
  "Hajee Mohammad Danesh Science & Technology University",
  "Mawlana Bhashani Science & Technology University",
  "Patuakhali Science And Technology University",
  "Sher-e-Bangla Agricultural University",
  "Chittagong University of Engineering & Technology (CUET)",
  "Rajshahi University of Engineering & Technology (RUET)",
  "Khulna University of Engineering & Technology (KUET)",
  "Dhaka University of Engineering & Technology (DUET)",
  "Noakhali Science & Technology University",
  "Jagannath University",
  "Comilla University",
  "Jatiya Kabi Kazi Nazrul Islam University",
  "Chittagong Veterinary and Animal Sciences University",
  "Sylhet Agricultural University",
  "Jessore University of Science & Technology",
  "Pabna University of Science and Technology",
  "Begum Rokeya University, Rangpur",
  "Bangladesh University of Professionals",
  "Gopalganj Science & Technology University",
  "Bangladesh University of Textiles",
  "University of Barishal",
  "Rangamati Science and Technology University",
  "Bangladesh Maritime University",
  "Islamic Arabic University",
  "Chittagong Medical University",
  "Rajshahi Medical University",
  "Rabindra University, Bangladesh",
  "University of Frontier Technology, Bangladesh",
  "Netrokona University",
  "Khulna Agricultural University",
  "Jamalpur Science and Technology University",
  "Sylhet Medical University, Sylhet",
  "Aviation And Aerospace University, Bangladesh",
  "Chandpur Science and Technology University",
  "Kishoreganj University",
  "Hobiganj Agricultural University",
  "Khulna Medical University, Khulna",
  "Kurigram Agricultural University",
  "Sunamganj Science and Technology University",
  "Pirojpur Science & Technology University",
  "Naogaon University",
  "Meherpur University",
  "Bogra Science and Technology University",
  "Dhaka Central University",
  "Thakurgaon University",
  "Lakshmipur Science & Technology University",
  "Narayanganj Science and Technology University",
  "Shariatpur Agricultural University"
] as const;

export const PRIVATE_UNIVERSITIES = [
  "North South University",
  "University of Science & Technology Chittagong",
  "Independent University, Bangladesh",
  "International University of Business Agriculture & Technology",
  "International Islamic University Chittagong",
  "Ahsanullah University of Science and Technology",
  "American International University-Bangladesh",
  "East West University",
  "University of Asia Pacific",
  "BRAC University",
  "Premier University",
  "Southeast University",
  "Daffodil International University",
  "Green University of Bangladesh",
  "World University of Bangladesh",
  "Eastern University",
  "United International University",
  "Bangladesh University of Business & Technology (BUBT)",
  "University of Liberal Arts Bangladesh",
  "East Delta University",
  "Varendra University",
  "BGMEA University of Fashion & Technology(BUFT)",
  "Britannia University",
  "Bangladesh University of Health Sciences",
  "Chittagong Independent University",
  "Notre Dame University Bangladesh"
] as const;

const UNIVERSITY_ALIASES: Record<string, string> = {
  "University of Dhaka": "DU ঢাকা বিশ্ববিদ্যালয় ঢাবি",
  "University of Rajshahi": "RU রাজশাহী বিশ্ববিদ্যালয় রাবি",
  "University of Chittagong": "CU চট্টগ্রাম বিশ্ববিদ্যালয় চবি",
  "Bangladesh University of Engineering & Technology": "BUET বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয় বুয়েট",
  "Jahangirnagar University": "JU জাহাঙ্গীরনগর বিশ্ববিদ্যালয় জাবি",
  "Jagannath University": "JnU জগন্নাথ বিশ্ববিদ্যালয় জবি",
  "Noakhali Science & Technology University": "NSTU নোয়াখালী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় নোবিপ্রবি",
  "Shahjalal University of Science & Technology": "SUST শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় শাবিপ্রবি",
  "National University": "NU জাতীয় বিশ্ববিদ্যালয়",
  "BRAC University": "BRACU ব্র্যাক ইউনিভার্সিটি",
  "North South University": "NSU নর্থ সাউথ ইউনিভার্সিটি",
  "American International University-Bangladesh": "AIUB",
};

function normalizeSearch(value: string) {
  return value.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, "");
}

export function matchesUniversity(name: string, query: string) {
  const normalizedQuery = normalizeSearch(query);
  const initials = name.match(/(?:^|[\s-])[A-Z]/g)?.join("") ?? "";
  return [name, initials, UNIVERSITY_ALIASES[name] ?? ""]
    .some((candidate) => normalizeSearch(candidate).includes(normalizedQuery));
}
