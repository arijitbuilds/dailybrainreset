
import { DailyData, LogicQuestion, Vocabulary } from './types';

/**
 * এই ফাইলটি শুধুমাত্র তখন ব্যবহার করা হয় যখন Gemini AI কোনো কারণে কাজ করে না।
 */

const LOGIC_POOL: LogicQuestion[] = [
  { question: "যদি একটি ইলেকট্রিক ট্রেন উত্তর দিকে যায়, তবে ট্রেনের ধোঁয়া কোন দিকে যাবে?", options: ["দক্ষিণ দিকে", "উত্তর দিকে", "বাতাসের দিকে", "কোনো দিকেই না"], correctIndex: 3 },
  { question: "৩টি আপেল থেকে ২টি সরিয়ে নিলে আপনার কাছে কয়টি আপেল থাকবে?", options: ["১টি", "২টি", "৩টি", "০টি"], correctIndex: 1 },
  { question: "বাবার ৪ জন সন্তান—উওর, দক্ষিণ, পূর্ব। ৪র্থ জনের নাম কী?", options: ["পশ্চিম", "সন্তান", "নাম নেই", "আকাশ"], correctIndex: 1 },
  { question: "কোন জিনিসটি ভাঙলে ব্যবহার করা যায়?", options: ["গ্লাস", "ডিম", "লাঠি", "মন"], correctIndex: 1 },
  { question: "১ থেকে ১০০ এর মধ্যে কতটি ৯ আছে?", options: ["১০টি", "১১টি", "১৯টি", "২০টি"], correctIndex: 3 },
  { question: "কোন মাস ২৮ দিনের হয়?", options: ["ফেব্রুয়ারি", "মার্চ", "সব মাস", "জানুয়ারি"], correctIndex: 2 },
  { question: "১ কেজি তুলা আর ১ কেজি লোহার মধ্যে কোনটি বেশি ভারী?", options: ["লোহা", "তুলা", "উভয়ই সমান", "তুলা অনেক হালকা"], correctIndex: 2 },
  { question: "একটি দেয়াল ঘড়ি দিনে কয়বার ১২টা বাজায়?", options: ["১ বার", "২ বার", "১২ বার", "২৪ বার"], correctIndex: 1 },
  { question: "৫ জন মানুষের ৫টি আপেল খেতে ৫ মিনিট লাগে। ১০০ জন মানুষের ১০০টি খেতে কত মিনিট লাগবে?", options: ["১০০ মিনিট", "৫ মিনিট", "২০ মিনিট", "১ মিনিট"], correctIndex: 1 },
  { question: "পিতা ও পুত্রের বর্তমান বয়সের সমষ্টি ৫০ বছর। ৫ বছর আগে তাদের বয়সের সমষ্টি কত ছিল?", options: ["৪৫ বছর", "৪০ বছর", "৩৫ বছর", "৫০ বছর"], correctIndex: 1 },
  { question: "কোন পাখির ডানা নেই?", options: ["উটপাখি", "পেঙ্গুইন", "কিউয়ি", "পাখি ডানা ছাড়া হয় না"], correctIndex: 2 },
  { question: "একটি পুকুরে প্রতিদিন পদ্মফুলের সংখ্যা দ্বিগুণ হয়। ৩০ দিনে পুকুরটি পূর্ণ হলে, কত দিনে অর্ধেক পূর্ণ ছিল?", options: ["১৫ দিনে", "২৯ দিনে", "২০ দিনে", "২৫ দিনে"], correctIndex: 1 },
  { question: "মানুষের শরীরের কোন অংশ কখনো বাড়ে না?", options: ["নখ", "চুল", "চোখের মণি", "কান"], correctIndex: 2 },
  { question: "কোন জিনিসের মাথা আছে কিন্তু লেজ নেই?", options: ["মানুষ", "মুদ্রা (Coin)", "পাহাড়", "লাঠি"], correctIndex: 1 },
  { question: "শূন্য থেকে ৯ পর্যন্ত সব সংখ্যা গুণ করলে গুণফল কত হবে?", options: ["১০০", "৪৫", "শূন্য", "৯৯৯"], correctIndex: 2 },
  { question: "সাদা রঙের কোকিল কোথায় দেখা যায়?", options: ["অস্ট্রেলিয়ায়", "কক্সবাজারে", "কোথাও না", "শুধুমাত্র চিড়িয়াখানায়"], correctIndex: 2 },
  { question: "এক ডজন কলা মানে ১২টি। তবে আধ ডজন ডজন কলার অর্ধেক কয়টি?", options: ["৬টি", "৩টি", "৭২টি", "৩৬টি"], correctIndex: 3 },
  { question: "বলুন তো কোন সাগর আছে কিন্তু জল নেই?", options: ["ম্যাপে", "চাঁদে", "মরুভূমিতে", "গল্পের বইয়ে"], correctIndex: 0 },
  { question: "সবচেয়ে হালকা গ্যাস কোনটি?", options: ["অক্সিজেন", "নাইট্রোজেন", "হাইড্রোজেন", "কার্বন-ডাই-অক্সাইড"], correctIndex: 2 },
  { question: "কোন শহরটি চিরকাল ঘুমিয়ে থাকে?", options: ["কলকাতা", "ঢাকা", "ঘুম (Ghum)", "মুম্বাই"], correctIndex: 2 },
  { question: "কোন জিনিসটি নিজের নাম বললেই ভেঙে যায়?", options: ["কাঁচ", "স্তব্ধতা (Silence)", "বরফ", "বন্ধুত্ব"], correctIndex: 1 },
  { question: "কোন মাসে মানুষ সবচেয়ে কম ঘুমায়?", options: ["ফেব্রুয়ারি", "মার্চ", "মে", "জুন"], correctIndex: 0 },
  { question: "একটি বাসে ১০ জন যাত্রী ছিল। ৩ জন নামলো এবং ৫ জন উঠলো। এখন কয়জন আছে (ড্রাইভার বাদে)?", options: ["১২ জন", "১০ জন", "১৫ জন", "৮ জন"], correctIndex: 0 },
  { question: "সবচেয়ে দ্রুতগামী প্রাণী কোনটি?", options: ["বাঘ", "ঘোড়া", "চিতাবাঘ", "সিংহ"], correctIndex: 2 },
  { question: "একটি উড়োজাহাজ ভারত ও পাকিস্তানের বর্ডারে ক্র্যাশ করলো। বেঁচে যাওয়া মানুষদের কোথায় কবর দেওয়া হবে?", options: ["ভারতে", "পাকিস্তানে", "বর্ডারে", "কোথাও না"], correctIndex: 3 },
  { question: "কোন জীব দাঁড়িয়ে ঘুমায়?", options: ["হাতি", "ঘোড়া", "গরু", "উট"], correctIndex: 1 },
  { question: "পৃথিবীর সবচেয়ে বড় ফুল কোনটি?", options: ["সূর্যমুখী", "পদ্ম", "র‍্যাফ্লেসিয়া", "গোলাপ"], correctIndex: 2 },
  { question: "মানুষের মুখে কয়টি দাঁত থাকে (পূর্ণবয়স্ক)?", options: ["২৮টি", "৩০টি", "৩২টি", "৩৪টি"], correctIndex: 2 },
  { question: "সূর্য কোন দিক থেকে ওঠে?", options: ["পূর্ব", "পশ্চিম", "উত্তর", "দক্ষিণ"], correctIndex: 0 },
  { question: "কোনটি স্তন্যপায়ী প্রাণী নয়?", options: ["মানুষ", "তিমি", "মুরগি", "কুকুর"], correctIndex: 2 },
  { question: "মানুষের হৃৎপিণ্ড মিনিটে কতবার স্পন্দিত হয় (গড়ে)?", options: ["৬০ বার", "৭২ বার", "৮০ বার", "৯০ বার"], correctIndex: 1 },
  { question: "কোন জিনিসটি পরিষ্কার করলে কালো হয়ে যায়?", options: ["গাাড়ি", "ঘর", "বোর্ড (Blackboard)", "জুতো"], correctIndex: 2 },
  { question: "কোন জিনিসের অনেক দাঁত আছে কিন্তু কামড়াতে পারে না?", options: ["চিরুনি", "কুকুর", "করাত", "চাকু"], correctIndex: 0 },
  { question: "কোন জিনিসের দুটি পা আছে কিন্তু হাঁটতে পারে না?", options: ["মানুষ", "কম্পাস", "টেবিল", "চেয়ার"], correctIndex: 1 },
  { question: "কোন ফলের ভেতর জল থাকে?", options: ["আম", "কাঁঠাল", "ডাব", "কলা"], correctIndex: 2 },
  { question: "রাত হলে কোন পাখি দেখতে পায়?", options: ["কাক", "পেঁচা", "চিল", "কবুতর"], correctIndex: 1 },
  { question: "সবুজ রঙের রক্ত কোন প্রাণীর হয়?", options: ["সাপ", "মাছ", "স্কিঙ্ক (Skink)", "ব্যাঙ"], correctIndex: 2 },
  { question: "কোন প্রাণী শব্দ করতে পারে না?", options: ["জিরাফ", "হাতি", "বাঘ", "ভাল্লুক"], correctIndex: 0 },
  { question: "সবচেয়ে বেশিদিন বাঁচে কোন প্রাণী?", options: ["হাতি", "কচ্ছপ", "তিমি", "মানুষ"], correctIndex: 1 },
  { question: "কোন গাছ সবচেয়ে দ্রুত বৃদ্ধি পায়?", options: ["বট", "বাঁশ", "আম", "নারকেল"], correctIndex: 1 },
  { question: "কোন দেশে কোনো সাপ নেই?", options: ["ভারত", "আয়ারল্যান্ড", "চীন", "আমেরিকা"], correctIndex: 1 },
  { question: "কোন জিনিসটি যত টানি তত ছোট হয়?", options: ["লাঠি", "দড়ি", "বিড়ি/সিগারেট", "রাবার"], correctIndex: 2 },
  { question: "কোন জিনিসের চাবি আছে কিন্তু তালা খোলে না?", options: ["পিয়ানো", "গাড়ি", "আলমারি", "লকার"], correctIndex: 0 },
  { question: "কোন জিনিসটির ঘাড় আছে কিন্তু মাথা নেই?", options: ["শার্ট", "বোতল", "লাঠি", "জুতো"], correctIndex: 1 },
  { question: "বৃষ্টির জল কোন ভিটামিন সমৃদ্ধ হয়?", options: ["ভিটামিন এ", "ভিটামিন সি", "ভিটামিন বি-১২", "ভিটামিন ডি"], correctIndex: 2 },
  { question: "কোন প্রাণীর তিনটি হৃৎপিণ্ড থাকে?", options: ["হাঙর", "অক্টোপাস", "তিমি", "ডলফিন"], correctIndex: 1 },
  { question: "কোন দেশে সূর্য মাঝরাতে দেখা যায়?", options: ["নরওয়ে", "জাপান", "কানাডা", "আইসল্যান্ড"], correctIndex: 0 },
  { question: "সবচেয়ে বেশি অক্সিজেন দেয় কোন গাছ?", options: ["বট", "পিপল (অশ্বত্থ)", "নিম", "আম"], correctIndex: 1 },
  { question: "কোন প্রাণীর দুধ গোলাপি রঙের হয়?", options: ["উট", "হাতি", "হিপ্পোপটেমাস", "জিরাফ"], correctIndex: 2 },
  { question: "কোন ফুল ১২ বছরে একবার ফোটে?", options: ["নীলকুরঞ্জি", "গোলাপ", "পদ্ম", "সূর্যমুখী"], correctIndex: 0 },
  { question: "কোন প্রাণী আয়নায় নিজেকে চিনতে পারে?", options: ["বিড়াল", "কুকুর", "শিম্পাঞ্জি", "ঘোড়া"], correctIndex: 2 },
  { question: "কোন দেশে সবথেকে বেশি হাতি পাওয়া যায়?", options: ["ভারত", "লাওস", "থাইল্যান্ড", "আফ্রিকা"], correctIndex: 1 },
  { question: "কয়টি মহাদেশ আছে পৃথিবীতে?", options: ["৫টি", "৬টি", "৭টি", "৮টি"], correctIndex: 2 },
  { question: "সবচেয়ে ছোট দেশ কোনটি?", options: ["ভ্যাটিকান সিটি", "মোনাকো", "মালদ্বীপ", "সিঙ্গাপুর"], correctIndex: 0 },
  { question: "রংধনুর মাঝখানের রং কোনটি?", options: ["লাল", "নীল", "সবুজ", "হলুদ"], correctIndex: 2 },
  { question: "কোন রঙের আলো সবথেকে দূরে দেখা যায়?", options: ["সাদা", "হলুদ", "লাল", "সবুজ"], correctIndex: 2 },
  { question: "কোন প্রাণী জিভ দিয়ে কান পরিষ্কার করে?", options: ["জিরাফ", "হাতি", "উট", "হরিণ"], correctIndex: 0 },
  { question: "সবচেয়ে গরম গ্রহ কোনটি?", options: ["মঙ্গল", "শুক্র", "বুধ", "বৃহস্পতি"], correctIndex: 1 },
  { question: "পৃথিবীর কভার বা খোলসকে কী বলা হয়?", options: ["ক্রাস্ট", "ম্যান্টল", "কোর", "স্তর"], correctIndex: 0 },
  { question: "কোন গ্যাস আগুন নেভাতে সাহায্য করে?", options: ["অক্সিজেন", "নাইট্রোজেন", "কার্বন ডাই অক্সাইড", "হাইড্রোজেন"], correctIndex: 2 },
  { question: "কোন প্রাণীর কান নেই?", options: ["সাপ", "টিকটিকি", "ব্যাঙ", "মাছ"], correctIndex: 0 },
  { question: "পিঁপড়ের কয়টি পা থাকে?", options: ["৪টি", "৬টি", "৮টি", "১০টি"], correctIndex: 1 },
  { question: "সবচেয়ে বড় মহাসাগর কোনটি?", options: ["আটলান্টিক", "প্রশান্ত মহাসাগর", "ভারত মহাসাগর", "আর্কটিক"], correctIndex: 1 },
  { question: "কোন দেশে সাদা হাতি পাওয়া যায়?", options: ["থাইল্যান্ড", "ভারত", "শ্রীলঙ্কা", "নেপাল"], correctIndex: 0 },
  { question: "সবচেয়ে লম্বা প্রাণী কোনটি?", options: ["হাতি", "জিরাফ", "উট", "উটপাখি"], correctIndex: 1 },
  { question: "মাছের নিঃশ্বাস নেওয়ার অঙ্গ কোনটি?", options: ["ফুসফুস", "ফুলকা", "নাক", "ত্বক"], correctIndex: 1 },
  { question: "কোন গ্রহে মানুষ প্রথম মহাকাশযান পাঠিয়েছে?", options: ["চাঁদ (উপগ্রহ)", "মঙ্গল", "শুক্র", "বুধ"], correctIndex: 0 },
  { question: "বলুন তো কোন গাছ বেশিদিন বাঁচে?", options: ["বট", "পাইন", "অলিভ", "সেকুয়া"], correctIndex: 3 },
  { question: "কোন পাখির ডিম সবচেয়ে বড়?", options: ["উটপাখি", "ঈগল", "ময়ূর", "হাঁস"], correctIndex: 0 },
  { question: "কোন প্রাণীর ঘাড় নেই?", options: ["মাছ", "ব্যাঙ", "সাপ", "কচ্ছপ"], correctIndex: 0 },
  { question: "কোন প্রাণী সারাজীবন দাঁড়িয়ে থাকে?", options: ["হাতি", "ঘোড়া", "হাঙর (সারাক্ষণ সাঁতার কাটতে হয়)", "জিরাফ"], correctIndex: 2 },
  { question: "কোন ফলের রস থেকে মদ তৈরি হয়?", options: ["আম", "আঙ্গুর", "লিচু", "কলা"], correctIndex: 1 },
  { question: "কোন প্রাণীর কোনো হাড় নেই?", options: ["হাঙর", "অক্টোপাস", "জেলেফিশ", "সবগুলোই"], correctIndex: 3 },
  { question: "কোন দেশে কোনো নদী নেই?", options: ["কাতার", "সৌদি আরব", "দুবাই", "কুয়েত"], correctIndex: 1 },
  { question: "সবচেয়ে উঁচু পর্বতশৃঙ্গ কোনটি?", options: ["কে-টু", "মাউন্ট এভারেস্ট", "কাঞ্চনজঙ্ঘা", "লোৎসে"], correctIndex: 1 },
  { question: "কোন রক্তের গ্রুপ সর্বজনীন দাতা?", options: ["এ+", "বি+", "এবি+", "ও-"], correctIndex: 3 },
  { question: "কোন জিনিসের পা নেই কিন্তু চলে?", options: ["ঘড়ি", "গাড়ি", "মানুষ", "নদী"], correctIndex: 0 },
  { question: "কোন জিনিসটি আপনার কাছে আছে, কিন্তু অন্যেরা আপনার চেয়ে বেশি ব্যবহার করে?", options: ["টাকা", "আপনার নাম", "গাড়ি", "বই"], correctIndex: 1 },
  { question: "কোন জিনিসটি ভিজে গেলে ব্যবহারের যোগ্য হয়?", options: ["কাপড়", "চা পাতা/ব্যাগ", "তোয়ালে", "জুতো"], correctIndex: 1 },
  { question: "কোন জিনিসের প্রাণ নেই কিন্তু বাড়তে পারে?", options: ["নখ", "পাহাড়", "মেঘ", "আগুন"], correctIndex: 3 },
  { question: "কোন জিনিসের মাথা আছে, কিন্তু চোখ নেই?", options: ["পেরেক", "মানুষ", "কুকুর", "পাখি"], correctIndex: 0 },
  { question: "কোন জিনিসটি যত বেশি থাকে, তত কম দেখা যায়?", options: ["আলো", "অন্ধকার", "ধোঁয়া", "মেঘ"], correctIndex: 1 },
  { question: "কোন জিনিসটি নিচ থেকে ওপরে যায় কিন্তু কখনো ওপর থেকে নিচে আসে না?", options: ["গাড়ি", "উড়োজাহাজ", "মানুষের বয়স", "পাখি"], correctIndex: 2 },
  { question: "কোন জিনিসের ডানা নেই কিন্তু ওড়ে?", options: ["ঘুড়ি", "পাখি", "উড়োজাহাজ", "মেঘ"], correctIndex: 0 },
  { question: "কোন জিনিসটি কামড়ালে বড় হয়?", options: ["রুটিন", "গর্ত", "মন", "রাবার"], correctIndex: 1 },
  { question: "কোন জিনিসের মুখ আছে কিন্তু কথা বলতে পারে না?", options: ["পুতুল", "নদী", "বই", "টেলিফোন"], correctIndex: 1 },
  { question: "কোন জিনিসটি সব জায়গায় ঘোরে কিন্তু ঘরের ভেতরে আসে না?", options: ["গাড়ি", "রাস্তা", "পাখি", "বাতাস"], correctIndex: 1 },
  { question: "কোন জিনিসটি শুধু ভাঙার জন্যই তৈরি হয়?", options: ["কাঁচ", "ডিম", "রেকর্ড (Record)", "মন"], correctIndex: 2 },
  { question: "কোন জিনিসটি ওপর থেকে পড়লে শব্দ হয় না?", options: ["তুলা", "বরফ", "বৃষ্টি", "আলো"], correctIndex: 3 },
  { question: "কোন জিনিসটি জলে পড়লেও ভেজে না?", options: ["তেল", "পাথর", "ছায়া", "মাছ"], correctIndex: 2 }
];

const VOCAB_POOL: Vocabulary[] = [
  { word: "Resilience", meaning: "সহনশীলতা বা প্রতিকূলতা কাটিয়ে ওঠার ক্ষমতা", sentence: "ব্যর্থতার পরেও ঘুরে দাঁড়ানোর জন্য আমাদের সহনশীলতা প্রয়োজন।" },
  { word: "Gratitude", meaning: "কৃতজ্ঞতা", sentence: "প্রতিদিন কৃতজ্ঞতা প্রকাশ করলে মন শান্ত থাকে।" },
  { word: "Persistence", meaning: "অধ্যবসায়", sentence: "অধ্যবসায়ই হলো সাফল্যের প্রধান চাবিকাঠি।" },
  { word: "Benevolence", meaning: "দয়া বা পরোপকার", sentence: "তার পরোপকারী স্বভাব সবার কাছে প্রশংসিত।" },
  { word: "Adventure", meaning: "সাহসিক অভিযান", sentence: "পাহাড় চড়া আমাদের জন্য একটি বড় অভিযান ছিল।" },
  { word: "Integrity", meaning: "সততা ও নীতিপরায়ণতা", sentence: "কাজের ক্ষেত্রে নীতিপরায়ণতা বজায় রাখা খুব জরুরি।" },
  { word: "Elegance", meaning: "মার্জিত ভাব বা লালিত্য", sentence: "তার পোশাকে একটি মার্জিত ভাব ফুটে উঠেছে।" },
  { word: "Optimism", meaning: "আশাবাদ", sentence: "আশাবাদী মানুষ সবসময় ভবিষ্যতের ভালো দিকটা দেখে।" },
  { word: "Empathy", meaning: "সহানুভূতি", sentence: "অন্যের দুঃখ বোঝার জন্য সহানুভূতি থাকা প্রয়োজন।" },
  { word: "Curiosity", meaning: "কৌতূহল", sentence: "শিশুদের কৌতূহল তাদের নতুন কিছু শিখতে সাহায্য করে।" }
];

const REFLECTION_POOL: string[] = [
  "আজকের দিনে এমন একটি মুহূর্ত কী ছিল যা আপনাকে সত্যিই আনন্দ দিয়েছে?",
  "নিজের সম্পর্কে এমন একটি গুণের কথা ভাবুন যা আপনি সবচেয়ে বেশি পছন্দ করেন।",
  "আগামীকাল আপনি কোন একটি ছোট কাজ দিয়ে দিনটি শুরু করতে চান?",
  "আজ আপনি কার জন্য কৃতজ্ঞ বোধ করছেন?",
  "আপনার জীবনের সবচেয়ে বড় লক্ষ্য কী?",
  "আপনার কোন অভ্যাসটি আপনি পরিবর্তন করতে চান?",
  "আপনার প্রিয় মানুষটির একটি ভালো গুণের কথা বলুন।",
  "আপনি কি নিজেকে যথেষ্ট ভালোবাসেন?",
  "আপনার শৈশবের সেরা স্মৃতি কোনটি?",
  "আজকের দিনে আপনার সবচেয়ে বড় সাফল্য কোনটি?"
];

/**
 * প্রতিদিন এবং প্রতি ইউজারের জন্য ভিন্ন ডাটা পাওয়ার ইউনিক লজিক।
 */
export const getDailyData = (): DailyData => {
  const now = new Date();
  const dayString = now.toISOString().split('T')[0];
  
  const statsData = localStorage.getItem('daily_brain_reset_stats');
  const userName = statsData ? JSON.parse(statsData).userName || 'User' : 'User';
  
  // Hash function for pseudo-randomness using Date + UserName
  const hash = (str: string) => {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(31, h) + str.charCodeAt(i) | 0;
    }
    return Math.abs(h);
  };

  const seed = hash(dayString + userName);
  
  // ৫টি লজিক প্রশ্ন র্যান্ডম ভাবে নির্বাচন
  const dailyLogic: LogicQuestion[] = [];
  const indicesUsed = new Set<number>();
  
  let attempts = 0;
  while (dailyLogic.length < 5 && attempts < 100) {
    // Using a different offset for each question slot based on the seed
    const idx = (seed + dailyLogic.length * 13 + attempts) % LOGIC_POOL.length;
    if (!indicesUsed.has(idx)) {
      dailyLogic.push(LOGIC_POOL[idx]);
      indicesUsed.add(idx);
    }
    attempts++;
  }

  // Fallback if loop failed to find unique ones
  if (dailyLogic.length < 5) {
      for(let i=0; i<5; i++) if(!dailyLogic[i]) dailyLogic[i] = LOGIC_POOL[i];
  }

  const vocab = VOCAB_POOL[seed % VOCAB_POOL.length];
  const reflection = REFLECTION_POOL[seed % REFLECTION_POOL.length];

  return {
    logic: dailyLogic,
    vocab,
    reflection
  };
};
